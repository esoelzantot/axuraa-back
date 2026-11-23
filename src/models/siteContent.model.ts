import mongoose, { Schema } from 'mongoose'

/**
 * Editable website content. `section:<name>` documents hold the /site data,
 * `text:<path>` documents hold one text of the website that replaces the
 * default built into the site.
 */
export interface ISiteContent {
  key: string
  value: any
}

const siteContentSchema = new Schema<ISiteContent>(
  {
    key: { type: String, required: true, unique: true },
    value: { type: Schema.Types.Mixed, required: true }
  },
  { timestamps: true, minimize: false }
)

const SiteContent = mongoose.model<ISiteContent>(
  'SiteContent',
  siteContentSchema
)
export default SiteContent
