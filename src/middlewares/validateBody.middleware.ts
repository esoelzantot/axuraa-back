import { RequestHandler } from 'express'

import { translate } from '@utils/translate.js'

const validateBodyMiddleware = (schema: any): RequestHandler => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      allowUnknown: false,
      stripUnknown: false
    })

    if (error) {
      const errors = error.details.map((detail: any) => ({
        field: detail.context?.key || null,
        message: translate(detail.message, (req as any).lang)
      }))

      return res.status(400).json({
        status: 'error',
        message: 'Validation failed',
        errors
      })
    }

    req.body = value
    next()
  }
}

export default validateBodyMiddleware
