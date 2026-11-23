import teamMemberControllers from '@controllers/teamMember.controller.js'
import authenticate, {
  optionalAuthenticate
} from '@middlewares/authentication.middleware.js'
import authorize, { CAN_DELETE } from '@middlewares/authorization.middleware.js'
import validateBodyMiddleware from '@middlewares/validateBody.middleware.js'
import teamMemberSchemas from '@schemas/teamMember.schemas.js'
import express from 'express'

import { teamImageUpload } from '@utils/uploadFiles.js'

const router = express.Router()

router.post(
  '/',
  authenticate,
  validateBodyMiddleware(teamMemberSchemas.createTeamMemberSchema),
  teamMemberControllers.createTeamMember
)
router.get(
  '/:id',
  optionalAuthenticate,
  teamMemberControllers.getTeamMemberById
)
router.get('/', optionalAuthenticate, teamMemberControllers.getAllTeamMembers)
router.put(
  '/:id',
  authenticate,
  validateBodyMiddleware(teamMemberSchemas.updateTeamMemberSchema),
  teamMemberControllers.updateTeamMember
)
router.delete(
  '/:id',
  authenticate,
  authorize(CAN_DELETE),
  teamMemberControllers.deleteTeamMember
)

router.patch(
  '/:id/image',
  authenticate,
  teamImageUpload.single('image'),
  teamMemberControllers.updateTeamMemberImage
)

export default router
