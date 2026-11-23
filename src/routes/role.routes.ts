import roleControllers from '@controllers/role.controller.js'
import authenticate from '@middlewares/authentication.middleware.js'
import authorize, { CAN_DELETE } from '@middlewares/authorization.middleware.js'
import validateBodyMiddleware from '@middlewares/validateBody.middleware.js'
import roleSchemas from '@schemas/role.schemas.js'
import express from 'express'

const router = express.Router()

router.post(
  '/',
  authenticate,
  validateBodyMiddleware(roleSchemas.createRoleSchema),
  roleControllers.createRole
)
router.get('/:id', roleControllers.getRoleById)
router.get('/', roleControllers.getAllRoles)
router.put(
  '/:id',
  authenticate,
  validateBodyMiddleware(roleSchemas.updateRoleSchema),
  roleControllers.updateRole
)
router.delete(
  '/:id',
  authenticate,
  authorize(CAN_DELETE),
  roleControllers.deleteRole
)

export default router
