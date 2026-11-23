import technologyControllers from '@controllers/technology.controller.js'
import authenticate from '@middlewares/authentication.middleware.js'
import authorize, { CAN_DELETE } from '@middlewares/authorization.middleware.js'
import validateBodyMiddleware from '@middlewares/validateBody.middleware.js'
import technologySchemas from '@schemas/technology.schemas.js'
import express from 'express'

const router = express.Router()

router.post(
  '/',
  authenticate,
  validateBodyMiddleware(technologySchemas.createTechnologySchema),
  technologyControllers.createTechnology
)
router.get('/:id', technologyControllers.getTechnologyById)
router.get('/', technologyControllers.getAllTechnologies)
router.put(
  '/:id',
  authenticate,
  validateBodyMiddleware(technologySchemas.updateTechnologySchema),
  technologyControllers.updateTechnology
)
router.delete(
  '/:id',
  authenticate,
  authorize(CAN_DELETE),
  technologyControllers.deleteTechnology
)

export default router
