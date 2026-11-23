import Joi from '@constants/joi.constant.js'
import { RoleLevel } from '@enums/role.enums.js'

const createRoleSchema = Joi.Object.keys({
  title: Joi.FlexibleText.required(),
  level: Joi.Number.valid(...Object.values(RoleLevel)).required(),
  description: Joi.FlexibleText.optional()
})

const updateRoleSchema = Joi.Object.keys({
  title: Joi.FlexibleText.optional(),
  level: Joi.Number.valid(...Object.values(RoleLevel)).optional(),
  description: Joi.FlexibleText.optional().allow(null)
}).min(1)

export default {
  createRoleSchema,
  updateRoleSchema
}
