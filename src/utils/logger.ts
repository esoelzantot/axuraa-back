import { createLogger, format, transports } from 'winston'

import env from '@config/env.js'

const logger = createLogger({
  level: env.logLevel,
  format: format.combine(
    format.timestamp(),
    format.errors({ stack: true }),
    format.json()
  ),
  transports: [
    new transports.File({ filename: 'logs/error.log', level: 'error' }),
    new transports.File({ filename: 'logs/combined.log' })
  ]
})

// Container platforms collect stdout; files on their disks are lost on restart
logger.add(
  env.isProduction
    ? new transports.Console()
    : new transports.Console({
        format: format.combine(format.colorize(), format.simple())
      })
)

export default logger
