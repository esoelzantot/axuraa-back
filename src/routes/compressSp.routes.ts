import compressSpControllers from '@controllers/compressSp.controller.js'
import authenticate from '@middlewares/authentication.middleware.js'
import authorize, { CAN_DELETE } from '@middlewares/authorization.middleware.js'
import validateBodyMiddleware from '@middlewares/validateBody.middleware.js'
import compressSpSchemas from '@schemas/compressSp.schemas.js'
import express from 'express'

const router = express.Router()

router.post(
  '/',
  authenticate,
  validateBodyMiddleware(compressSpSchemas.createCompressSPSchema),
  compressSpControllers.createCompressSP
)
router.get('/:id', compressSpControllers.getCompressSPById)
router.get('/', compressSpControllers.getAllCompressSPs)
router.put(
  '/:id',
  authenticate,
  validateBodyMiddleware(compressSpSchemas.updateCompressSPSchema),
  compressSpControllers.updateCompressSP
)
router.delete(
  '/:id',
  authenticate,
  authorize(CAN_DELETE),
  compressSpControllers.deleteCompressSP
)

export default router
