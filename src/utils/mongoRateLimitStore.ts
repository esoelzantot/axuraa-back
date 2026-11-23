import crypto from 'crypto'
import { ClientRateLimitInfo, Options, Store } from 'express-rate-limit'
import mongoose, { Schema } from 'mongoose'

interface IRateLimitHit {
  _id: string
  hits: number
  expiresAt: Date
}

const rateLimitSchema = new Schema<IRateLimitHit>(
  {
    _id: String,
    hits: { type: Number, required: true },
    expiresAt: { type: Date, required: true }
  },
  { versionKey: false }
)
rateLimitSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 })

const RateLimitHit = mongoose.model<IRateLimitHit>(
  'RateLimitHit',
  rateLimitSchema
)

/** Counts hits in MongoDB, so every server instance shares the same limits */
export class MongoRateLimitStore implements Store {
  localKeys = false
  private windowMs = 0

  constructor(public prefix: string) {}

  init(options: Options): void {
    this.windowMs = options.windowMs
  }

  // IP addresses are personal data, so only a hash is stored
  private id(key: string): string {
    return crypto
      .createHash('sha256')
      .update(`${this.prefix}:${key}`)
      .digest('hex')
  }

  async increment(key: string): Promise<ClientRateLimitInfo> {
    try {
      return await this.hit(key)
    } catch (error: any) {
      // Two first requests can race to insert the same record
      if (error?.code !== 11000) throw error
      return await this.hit(key)
    }
  }

  private async hit(key: string): Promise<ClientRateLimitInfo> {
    const now = new Date()
    const expiresAt = new Date(now.getTime() + this.windowMs)
    const active = { $gt: ['$expiresAt', now] }
    const record = await RateLimitHit.findOneAndUpdate(
      { _id: this.id(key) },
      [
        {
          $set: {
            hits: { $cond: [active, { $add: ['$hits', 1] }, 1] },
            expiresAt: { $cond: [active, '$expiresAt', expiresAt] }
          }
        }
      ],
      { new: true, upsert: true }
    ).lean()
    return { totalHits: record!.hits, resetTime: record!.expiresAt }
  }

  async decrement(key: string): Promise<void> {
    await RateLimitHit.updateOne(
      { _id: this.id(key), hits: { $gt: 0 } },
      { $inc: { hits: -1 } }
    )
  }

  async resetKey(key: string): Promise<void> {
    await RateLimitHit.deleteOne({ _id: this.id(key) })
  }
}
