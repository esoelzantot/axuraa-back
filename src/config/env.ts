import path from 'path'
import { fileURLToPath } from 'url'
import dotenv from 'dotenv'

/**
 * ES module imports are evaluated before the importing module's own code, so
 * anything that reads process.env must import this module first. Otherwise it
 * runs before the .env file has been loaded.
 */
const configDir = path.dirname(fileURLToPath(import.meta.url))

// Load .env from config directory first, then fallback to root
dotenv.config({ path: path.join(configDir, '.env') })
dotenv.config()

const INSECURE_JWT_SECRETS = ['your-default-secret-key']

const required = (name: string): string => {
  const value = process.env[name]?.trim()
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`)
  }
  return value
}

const jwtSecret = required('JWT_SECRET')
if (INSECURE_JWT_SECRETS.includes(jwtSecret)) {
  throw new Error('JWT_SECRET is set to a publicly known value')
}

const port = Number.parseInt(process.env.PORT ?? '3000', 10)
if (!Number.isInteger(port) || port < 0 || port > 65535) {
  throw new Error('PORT must be a valid port number')
}

const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  isProduction: process.env.NODE_ENV === 'production',
  port,
  databaseUri: required('DATABASE_Atlas'),
  jwtSecret,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  logLevel:
    process.env.LOG_LEVEL ||
    (process.env.NODE_ENV === 'production' ? 'info' : 'debug')
}

export default env
