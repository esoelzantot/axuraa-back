import contactRequestControllers from '@controllers/contactRequest.controller.js'
import authenticate from '@middlewares/authentication.middleware.js'
import authorize, { CAN_DELETE } from '@middlewares/authorization.middleware.js'
import { contactLimiter } from '@middlewares/rateLimit.middleware.js'
import validateBodyMiddleware from '@middlewares/validateBody.middleware.js'
import contactRequestSchemas from '@schemas/contactRequest.schemas.js'
import express from 'express'

const router = express.Router()

router.post(
  '/',
  contactLimiter,
  validateBodyMiddleware(contactRequestSchemas.createContactRequestSchema),
  contactRequestControllers.createContactRequest
)
router.get(
  '/:id',
  authenticate,
  contactRequestControllers.getContactRequestById
)
router.get('/', authenticate, contactRequestControllers.getAllContactRequests)
router.put(
  '/:id',
  authenticate,
  validateBodyMiddleware(contactRequestSchemas.updateContactRequestBase),
  contactRequestControllers.updateContactRequest
)
router.delete(
  '/:id',
  authenticate,
  authorize(CAN_DELETE),
  contactRequestControllers.deleteContactRequest
)

export default router
