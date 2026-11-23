import path, { dirname } from 'path'
import { fileURLToPath } from 'url'

import '@config/env.js'

import {
  DEFAULT_LANGUAGE,
  isSupportedLanguage,
  LanguageType,
  SUPPORTED_LANGUAGES
} from '@enums/language.enums.js'
import errorHandler from '@middlewares/errorHandler.middleware.js'
import routes from '@routes/index.js'
import cors from 'cors'
import express, { NextFunction, Request, Response } from 'express'
import CreateError from 'http-errors'
import i18n from 'i18n'
import mongoose from 'mongoose'
import morgan from 'morgan'

import logger from '@utils/logger.js'
import { security } from '@utils/security.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const app = express()

// Request timing. Registered first so every response is measured.
app.use((req: Request, res: Response, next: NextFunction) => {
  const start = performance.now()

  res.on('finish', () => {
    logger.debug(
      `${req.method} ${req.originalUrl} ${res.statusCode} - ${(performance.now() - start).toFixed(2)} ms`
    )
  })

  next()
})

// Before the rate limiter, so browsers can read 429 and parse-error responses
app.use(
  cors({
    origin: '*'
  })
)

// Before the rate limiter, so platform probes are never throttled
app.get('/health', (req: Request, res: Response) => {
  const ready = mongoose.connection.readyState === 1
  res
    .status(ready ? 200 : 503)
    .json({ status: ready ? 'success' : 'error', database: ready })
})

// 1️⃣ أمان أول حاجة
security(app)
i18n.configure({
  locales: ['en', 'ar'],
  defaultLocale: DEFAULT_LANGUAGE,
  directory: path.join(__dirname, 'locales'),
  queryParameter: 'lang',
  // Catalog files are maintained by hand. Requests must never change them.
  autoReload: false,
  updateFiles: false,
  syncFiles: false,
  objectNotation: false,
  register: global
})

app.use((req: any, res, next) => {
  i18n.init(req, res, next)
})

// Read language from query or headers

app.use((req, res, next) => {
  let lang: LanguageType = DEFAULT_LANGUAGE

  if (typeof req.query.lang === 'string') {
    const queryLang = req.query.lang.toLowerCase()

    if (isSupportedLanguage(queryLang)) {
      lang = queryLang
    }
  } else if (typeof req.headers['accept-language'] === 'string') {
    // Honours quality values and regional tags such as ar-EG
    const headerLang = req.acceptsLanguages(...SUPPORTED_LANGUAGES)

    if (headerLang && isSupportedLanguage(headerLang)) {
      lang = headerLang
    }
  }

  ;(req as any).lang = lang
  req.setLocale?.(lang)

  next()
})
// app.use((req: Request, res: Response, next: NextFunction) => {
//   const lang =
//     (req.query.lang as string) || req.headers['accept-language'] || 'en'
//   if (typeof req.setLocale === 'function') {
//     req.setLocale(lang.startsWith('ar') ? 'ar' : 'en')
//   }
//   next()
// })

// Middlewares
app.use(express.static(path.join(__dirname, 'public')))

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'))
}

app.use('/api/v1', routes)

app.all('*', (req: Request, res: Response, next: NextFunction) => {
  next(CreateError(404, `Can't find ${req.originalUrl} on this server!`))
})

app.use(errorHandler)

export default app
