import express, { Application } from 'express'
import mongoSanitize from 'express-mongo-sanitize'
import rateLimit from 'express-rate-limit'
import helmet from 'helmet'
import hpp from 'hpp'

export const security = (app: Application): void => {
  // set security HTTP headers
  app.use(helmet())
  app.set('trust proxy', 1)

  // Limit requests from same API
  const limiter = rateLimit({
    max: 2000,
    windowMs: 60 * 60 * 1000,
    message: {
      status: 'error',
      message: 'Too many requests from this IP, please try again in an hour!'
    }
  })

  app.use('/', limiter)

  // Both parsers run before the sanitizers, so every body format is sanitized.
  // Bilingual content regularly exceeds 10kb.
  app.use(express.json({ limit: '100kb' }))
  app.use(express.urlencoded({ extended: true, limit: '100kb' }))

  // Data sanitization against noSQL query injection
  app.use(mongoSanitize())

  // Text is stored as entered; clients escape it when rendering. Escaping here
  // corrupted names, messages and passwords.

  // prevent parameter pollution in query strings; bodies may hold real arrays
  // and their shape is validated per route
  app.use(
    hpp({
      whitelist: [],
      checkBody: false
    })
  )
}
