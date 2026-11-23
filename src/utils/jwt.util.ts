import jwt from 'jsonwebtoken'

import env from '@config/env.js'
import { IJWTPayload } from '@interfaces/admin.interface.js'

export const generateToken = (payload: IJWTPayload): string => {
  return jwt.sign(payload, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn
  } as any)
}

export const verifyToken = (token: string): IJWTPayload => {
  return jwt.verify(token, env.jwtSecret, {
    algorithms: ['HS256']
  }) as IJWTPayload
}

export default {
  generateToken,
  verifyToken
}
