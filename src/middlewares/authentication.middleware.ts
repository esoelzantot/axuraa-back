import adminRepository from '@repositories/admin.repository.js'
import { NextFunction, Request, Response } from 'express'
import CreateError from 'http-errors'

import { IJWTPayload } from '@interfaces/admin.interface.js'
import jwtUtil from '@utils/jwt.util.js'

const loadAdmin = async (req: Request) => {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw CreateError(401, 'Access denied. No token provided.')
  }

  const token = authHeader.substring(7) // Remove 'Bearer ' prefix

  let decoded: IJWTPayload
  try {
    decoded = jwtUtil.verifyToken(token)
  } catch (error: any) {
    throw CreateError(
      401,
      error.name === 'TokenExpiredError' ? 'Token expired' : 'Invalid token'
    )
  }

  // The token only proves identity. The account and its role are read from the
  // database so deleted or demoted admins lose access immediately.
  const admin = await adminRepository.findAdminForAuth(decoded.adminId)
  if (!admin) {
    throw CreateError(401, 'Invalid token')
  }
  // iat has whole seconds
  if (
    admin.passwordChangedAt &&
    (decoded.iat ?? 0) < Math.floor(admin.passwordChangedAt.getTime() / 1000)
  ) {
    throw CreateError(401, 'Token expired')
  }

  return { id: String(admin._id), email: admin.email, role: admin.role }
}

const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    ;(req as any).admin = await loadAdmin(req)
    next()
  } catch (error) {
    next(error)
  }
}

/**
 * For public endpoints that return more data to admins. Anonymous requests and
 * requests with a bad token continue as anonymous.
 */
export const optionalAuthenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  if (!req.headers.authorization) return next()
  try {
    ;(req as any).admin = await loadAdmin(req)
    next()
  } catch (error: any) {
    if (error.status === 401) return next()
    next(error)
  }
}

export default authenticate
