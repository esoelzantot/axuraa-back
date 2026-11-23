import { AdminRole, AdminRoleType } from '@enums/admin.enums.js'
import { NextFunction, Request, Response } from 'express'
import CreateError from 'http-errors'

// Editors create and change content; deleting it needs an admin
export const CAN_DELETE: AdminRoleType[] = [
  AdminRole.SUPER_ADMIN,
  AdminRole.ADMIN
]

const authorize = (allowedRoles: AdminRoleType[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      const admin = (req as any).admin

      if (!admin) {
        throw CreateError(401, 'Authentication required')
      }

      if (!allowedRoles.includes(admin.role)) {
        throw CreateError(403, 'Access denied. Insufficient permissions.')
      }
      next()
    } catch (error) {
      next(error)
    }
  }
}

export default authorize
