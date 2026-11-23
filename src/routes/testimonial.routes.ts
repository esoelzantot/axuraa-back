import testimonialControllers from '@controllers/testimonial.controller.js'
import authenticate, {
  optionalAuthenticate
} from '@middlewares/authentication.middleware.js'
import authorize, { CAN_DELETE } from '@middlewares/authorization.middleware.js'
import validateBodyMiddleware from '@middlewares/validateBody.middleware.js'
import testimonialSchemas from '@schemas/testimonial.schemas.js'
import express from 'express'

const router = express.Router()

router.post(
  '/',
  authenticate,
  validateBodyMiddleware(testimonialSchemas.createTestimonialSchema),
  testimonialControllers.createTestimonial
)
router.get(
  '/:id',
  optionalAuthenticate,
  testimonialControllers.getTestimonialById
)
router.get('/', optionalAuthenticate, testimonialControllers.getAllTestimonials)
router.put(
  '/:id',
  authenticate,
  validateBodyMiddleware(testimonialSchemas.updateTestimonialSchema),
  testimonialControllers.updateTestimonial
)
router.delete(
  '/:id',
  authenticate,
  authorize(CAN_DELETE),
  testimonialControllers.deleteTestimonial
)

export default router
