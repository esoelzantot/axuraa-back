import { ErrorRequestHandler } from 'express'
import multer from 'multer'

import logger from '@utils/logger.js'
import { translate } from '@utils/translate.js'

const GENERIC_MESSAGE = 'Internal server error'

const isHttpStatus = (status: unknown): status is number =>
  Number.isInteger(status) &&
  (status as number) >= 400 &&
  (status as number) <= 599

/** Maps known error types to the HTTP status and message sent to the client */
const describeError = (err: any): { status: number; message: string } => {
  if (err?.name === 'CastError') {
    return { status: 400, message: `Invalid value for ${err.path}` }
  }
  if (err?.name === 'ValidationError' && err.errors) {
    const message = Object.values(err.errors)
      .map((e: any) =>
        e.name === 'CastError' ? `Invalid value for ${e.path}` : e.message
      )
      .join(', ')
    return { status: 400, message }
  }
  if (err?.code === 11000) {
    const fields = Object.keys(err.keyPattern ?? err.keyValue ?? {}).join(', ')
    return {
      status: 409,
      message: fields
        ? `A record with the same ${fields} already exists`
        : 'This record already exists'
    }
  }
  if (err instanceof multer.MulterError) {
    return {
      status: err.code === 'LIMIT_FILE_SIZE' ? 413 : 400,
      message: err.message
    }
  }
  // Cloudinary reports failures as plain objects carrying http_code
  if (err?.http_code) {
    return { status: 502, message: 'Image storage service error' }
  }

  const status = [err?.status, err?.statusCode].find(isHttpStatus) ?? 500
  // http-errors marks errors whose message may be shown; 5xx are hidden unless
  // they were explicitly exposed
  const canExpose = err?.expose ?? status < 500
  return {
    status,
    message:
      canExpose && typeof err?.message === 'string' && err.message
        ? err.message
        : GENERIC_MESSAGE
  }
}

const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  const { status, message } = describeError(err)

  logger.log(status >= 500 ? 'error' : 'warn', {
    message: String(err?.message ?? message),
    method: req.method,
    url: req.originalUrl,
    status,
    ...(status >= 500 && { stack: err?.stack }),
    admin: (req as any).admin?.id || 'unauthenticated'
  })

  // The response has started, so only Express can close the connection
  if (res.headersSent) return next(err)

  res.status(status).json({
    status: 'error',
    message: translate(message, (req as any).lang)
  })
}

export default errorHandler
