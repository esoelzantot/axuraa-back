import Joi from '@constants/joi.constant.js'
import { RoleLevel } from '@enums/role.enums.js'

const createRoleSchema = Joi.Object.keys({
  title: Joi.String.required(),
  level: Joi.Number.valid(...Object.values(RoleLevel)).required(),
  description: Joi.String.optional()
})

const updateRoleSchema = Joi.Object.keys({
  title: Joi.String.optional(),
  level: Joi.Number.valid(...Object.values(RoleLevel)).optional(),
  description: Joi.String.optional().allow(null)
}).min(1)

export default {
  createRoleSchema,
  updateRoleSchema
}
