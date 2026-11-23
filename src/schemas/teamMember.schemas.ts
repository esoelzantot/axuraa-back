import Joi from '@constants/joi.constant.js'
import { TeamMemberStatus } from '@enums/team.enums.js'

const createTeamMemberSchema = Joi.Object.keys({
  name: Joi.FlexibleText.required(),
  email: Joi.Email.optional(),
  phone_number: Joi.PhoneNumber.optional(),
  role_id: Joi.ObjectId.required(),
  bio: Joi.FlexibleText.optional(),
  image_url: Joi.URI.optional(),
  status: Joi.String.valid(...Object.values(TeamMemberStatus)).default(
    TeamMemberStatus.active
  ),
  technologies_used: Joi.Array.items(Joi.ObjectId).default([]),
  start_at: Joi.DateISO.optional(),
  is_displayed_in_website: Joi.Boolean.default(false)
}).or('email', 'phone_number')

const updateTeamMemberSchema = Joi.Object.keys({
  name: Joi.FlexibleText.optional(),
  email: Joi.Email.optional().allow(null),
  phone_number: Joi.PhoneNumber.optional().allow(null),
  role_id: Joi.ObjectId.optional(),
  bio: Joi.FlexibleText.optional().allow(null),
  image_url: Joi.URI.optional().allow(null),
  status: Joi.String.valid(...Object.values(TeamMemberStatus)).optional(),
  technologies_used: Joi.Array.items(Joi.ObjectId).optional(),
  start_at: Joi.DateISO.optional(),
  is_displayed_in_website: Joi.Boolean.optional()
}).min(1)

export default {
  createTeamMemberSchema,
  updateTeamMemberSchema
}
