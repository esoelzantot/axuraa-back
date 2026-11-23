import mongoose from 'mongoose'

import env from '@config/env.js'

import logger from '../utils/logger.js'

const connectDB = async (): Promise<void> => {
  try {
    const conn = await mongoose.connect(env.databaseUri)
    logger.info(` MongoDB Connected  : ${conn.connection.host}`)
  } catch (error: any) {
    logger.error(`Error connecting to MongoDB: ${error.message}`)
    process.exit(1)
  }
}

export default connectDB
