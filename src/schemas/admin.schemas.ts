import Joi from '@constants/joi.constant.js'
import { AdminRole } from '@enums/admin.enums.js'

const loginSchema = Joi.Object.keys({
  email: Joi.Email.required(),
  password: Joi.String.required()
})

const createAdminSchema = Joi.Object.keys({
  name: Joi.String.required(),
  email: Joi.Email.required(),
  password: Joi.String.min(8).required(),
  role: Joi.String.valid(...Object.values(AdminRole)).required()
})

const updateAdminSchema = Joi.Object.keys({
  name: Joi.String.optional(),
  email: Joi.Email.optional(),
  password: Joi.String.min(8).optional(),
  role: Joi.String.valid(...Object.values(AdminRole)).optional()
}).min(1)

export default {
  loginSchema,
  createAdminSchema,
  updateAdminSchema
}
