import env from '@config/env.js'

import '@config/cloudinary.js'

import { Server } from 'http'
import mongoose from 'mongoose'

import connectDB from '@config/db.js'
import logger from '@utils/logger.js'

import app from './app.js'

const SHUTDOWN_TIMEOUT_MS = 10_000

let server: Server | undefined
let shuttingDown = false

const shutdown = (signal: string, exitCode = 0): void => {
  if (shuttingDown) return
  shuttingDown = true
  logger.info(`${signal} received, shutting down`)

  // Do not let a hung connection block the exit
  setTimeout(() => process.exit(1), SHUTDOWN_TIMEOUT_MS).unref()

  const closeDb = async (): Promise<void> => {
    try {
      await mongoose.disconnect()
    } catch (error) {
      logger.error('Error closing MongoDB connection:', error)
    }
    process.exit(exitCode)
  }
  if (server) {
    server.close(closeDb)
    server.closeIdleConnections()
  } else {
    void closeDb()
  }
}

process.on('SIGTERM', () => shutdown('SIGTERM'))
process.on('SIGINT', () => shutdown('SIGINT'))
process.on('unhandledRejection', (reason) => {
  logger.error('Unhandled rejection:', reason)
  shutdown('unhandledRejection', 1)
})
process.on('uncaughtException', (error) => {
  logger.error('Uncaught exception:', error)
  shutdown('uncaughtException', 1)
})

// Accept traffic only once the database is ready
await connectDB()

if (!shuttingDown) {
  server = app.listen(env.port, '0.0.0.0', () => {
    logger.info(`App running on port ${env.port}`)
  })
}
