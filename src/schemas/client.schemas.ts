import Joi from '@constants/joi.constant.js'

const createClientSchema = Joi.Object.keys({
  name: Joi.String.optional(),
  company_name: Joi.String.optional(),
  email: Joi.Email.optional(),
  social_media: Joi.Array.items(Joi.URI).optional(),
  phone_number: Joi.PhoneNumber.optional(),
  country: Joi.String.optional(),
  description: Joi.String.optional(),
  image_url: Joi.URI.optional(),
  project_count: Joi.Number.min(0).optional()
}).or('name', 'company_name')

const updateClientSchema = Joi.Object.keys({
  name: Joi.String.optional().allow(null),
  company_name: Joi.String.optional().allow(null),
  email: Joi.Email.optional().allow(null),
  social_media: Joi.Array.items(Joi.URI).optional(),
  phone_number: Joi.PhoneNumber.optional().allow(null),
  country: Joi.String.optional().allow(null),
  description: Joi.String.optional().allow(null),
  image_url: Joi.URI.optional().allow(null),
  project_count: Joi.Number.min(0).optional()
}).min(1)

export default {
  createClientSchema,
  updateClientSchema
}
