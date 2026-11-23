import featureControllers from '@controllers/feature.controller.js'
import authenticate from '@middlewares/authentication.middleware.js'
import authorize, { CAN_DELETE } from '@middlewares/authorization.middleware.js'
import validateBodyMiddleware from '@middlewares/validateBody.middleware.js'
import featureSchemas from '@schemas/feature.schemas.js'
import express from 'express'

import uploadMiddleware from '@utils/uploadFiles.js'

const router = express.Router()

router.post(
  '/',
  authenticate,
  validateBodyMiddleware(featureSchemas.createFeatureSchema),
  featureControllers.createFeature
)
router.get('/:id', featureControllers.getFeatureById)
router.get('/', featureControllers.getAllFeatures)
router.put(
  '/:id',
  authenticate,
  validateBodyMiddleware(featureSchemas.updateFeatureSchema),
  featureControllers.updateFeature
)
router.delete(
  '/:id',
  authenticate,
  authorize(CAN_DELETE),
  featureControllers.deleteFeature
)

router.patch(
  '/:id/icon',
  authenticate,
  uploadMiddleware.single('image'),
  featureControllers.updateFeatureIcon
)

export default router
