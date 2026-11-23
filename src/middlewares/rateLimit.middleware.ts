import rateLimit from 'express-rate-limit'

import { MongoRateLimitStore } from '@utils/mongoRateLimitStore.js'

const createLimiter = (
  name: string,
  max: number,
  windowMinutes: number,
  options: { skipSuccessfulRequests?: boolean } = {}
) =>
  rateLimit({
    store: new MongoRateLimitStore(name),
    // A counter failure must not take the endpoint down
    passOnStoreError: true,
    max,
    windowMs: windowMinutes * 60 * 1000,
    standardHeaders: true,
    legacyHeaders: true,
    message: {
      status: 'error',
      message: 'Too many requests, please try again later'
    },
    ...options
  })

// Only failed logins count, so normal use is never blocked
export const loginLimiter = createLimiter('login', 10, 15, {
  skipSuccessfulRequests: true
})

// Each question is a paid call to the AI provider
export const botLimiter = createLimiter('bot', 60, 15)

export const contactLimiter = createLimiter('contact', 20, 60)
