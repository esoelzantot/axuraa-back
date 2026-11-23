import projectControllers from '@controllers/project.controller.js'
import authenticate, {
  optionalAuthenticate
} from '@middlewares/authentication.middleware.js'
import authorize, { CAN_DELETE } from '@middlewares/authorization.middleware.js'
import validateBodyMiddleware from '@middlewares/validateBody.middleware.js'
import projectSchemas from '@schemas/project.schemas.js'
import express from 'express'

import { projectImageUpload } from '@utils/uploadFiles.js'

const router = express.Router()

router.post(
  '/',
  authenticate,
  validateBodyMiddleware(projectSchemas.createProjectSchema),
  projectControllers.createProject
)
router.get('/:id', optionalAuthenticate, projectControllers.getProjectById)
router.get('/', optionalAuthenticate, projectControllers.getAllProjects)
router.put(
  '/:id',
  authenticate,
  validateBodyMiddleware(projectSchemas.updateProjectSchema),
  projectControllers.updateProject
)
router.delete(
  '/:id',
  authenticate,
  authorize(CAN_DELETE),
  projectControllers.deleteProject
)
router.patch(
  '/:id/main-image',
  authenticate,
  projectImageUpload.single('image'),
  projectControllers.updateProjectImage('main_image_url')
)

router.patch(
  '/:id/second-image',
  authenticate,
  projectImageUpload.single('image'),
  projectControllers.updateProjectImage('second_image_url')
)

export default router
