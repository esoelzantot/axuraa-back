import serviceControllers from '@controllers/service.controller.js'
import authenticate, {
  optionalAuthenticate
} from '@middlewares/authentication.middleware.js'
import authorize, { CAN_DELETE } from '@middlewares/authorization.middleware.js'
import validateBodyMiddleware from '@middlewares/validateBody.middleware.js'
import serviceSchemas from '@schemas/service.schemas.js'
import express from 'express'

import uploadMiddleware from '@utils/uploadFiles.js'

const router = express.Router()

router.post(
  '/',
  authenticate,
  validateBodyMiddleware(serviceSchemas.createServiceSchema),
  serviceControllers.createService
)
router.get('/:id', optionalAuthenticate, serviceControllers.getServiceById)
router.get('/', optionalAuthenticate, serviceControllers.getAllServices)
router.put(
  '/:id',
  authenticate,
  validateBodyMiddleware(serviceSchemas.updateServiceSchema),
  serviceControllers.updateService
)
router.delete(
  '/:id',
  authenticate,
  authorize(CAN_DELETE),
  serviceControllers.deleteService
)

router.patch(
  '/:id/icon',
  authenticate,
  uploadMiddleware.single('icon'),
  serviceControllers.updateServiceIcon
)

export default router
