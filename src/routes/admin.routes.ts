import adminControllers from '@controllers/admin.controller.js'
import { AdminRole } from '@enums/admin.enums.js'
import authenticate from '@middlewares/authentication.middleware.js'
import authorize from '@middlewares/authorization.middleware.js'
import { loginLimiter } from '@middlewares/rateLimit.middleware.js'
import validateBodyMiddleware from '@middlewares/validateBody.middleware.js'
import adminSchemas from '@schemas/admin.schemas.js'
import express from 'express'

const router = express.Router()

// Public routes
router.post(
  '/login',
  loginLimiter,
  validateBodyMiddleware(adminSchemas.loginSchema),
  adminControllers.login
)

// Protected routes - require authentication
router.post(
  '/',
  authenticate,
  authorize([AdminRole.SUPER_ADMIN]),
  validateBodyMiddleware(adminSchemas.createAdminSchema),
  adminControllers.createAdmin
)

router.get('/profile', authenticate, adminControllers.getAdminProfile)

router.get(
  '/',
  authenticate,
  authorize([AdminRole.SUPER_ADMIN]),
  adminControllers.getAllAdmins
)

router.put(
  '/:id',
  authenticate,
  authorize([AdminRole.SUPER_ADMIN]),
  validateBodyMiddleware(adminSchemas.updateAdminSchema),
  adminControllers.updateAdmin
)

router.delete(
  '/:id',
  authenticate,
  authorize([AdminRole.SUPER_ADMIN]),
  adminControllers.deleteAdmin
)

export default router
