import clientControllers from '@controllers/client.controller.js'
import authenticate, {
  optionalAuthenticate
} from '@middlewares/authentication.middleware.js'
import authorize, { CAN_DELETE } from '@middlewares/authorization.middleware.js'
import validateBodyMiddleware from '@middlewares/validateBody.middleware.js'
import clientSchemas from '@schemas/client.schemas.js'
import express from 'express'

import { clientImageUpload } from '@utils/uploadFiles.js'

const router = express.Router()

router.post(
  '/',
  authenticate,
  validateBodyMiddleware(clientSchemas.createClientSchema),
  clientControllers.createClient
)
router.get('/:id', optionalAuthenticate, clientControllers.getClientById)
router.get('/', optionalAuthenticate, clientControllers.getAllClients)
router.put(
  '/:id',
  authenticate,
  validateBodyMiddleware(clientSchemas.updateClientSchema),
  clientControllers.updateClient
)
router.delete(
  '/:id',
  authenticate,
  authorize(CAN_DELETE),
  clientControllers.deleteClient
)

router.patch(
  '/:id/image',
  authenticate,
  clientImageUpload.single('image'),
  clientControllers.updateClientImage
)

export default router
