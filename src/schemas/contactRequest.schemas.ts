import Joi from '@constants/joi.constant.js'
import { ContactServicesInterest, ContactStatus } from '@enums/contact.enums.js'

const createContactRequestSchema = Joi.Object.keys({
  full_name: Joi.String.required(),
  email: Joi.Email.optional(),
  phone_number: Joi.PhoneNumber.optional(),
  message: Joi.String.required(),
  services_interest: Joi.Array.items(
    Joi.String.valid(
      ...Object.values(ContactServicesInterest).map((s) => s.key)
    )
  )
    .min(1)
    .required()
}).or('email', 'phone_number')

const updateContactRequestBase = Joi.Object.keys({
  status: Joi.String.valid(...Object.values(ContactStatus)).optional(),
  full_name: Joi.String.optional(),
  email: Joi.Email.optional(),
  phone_number: Joi.PhoneNumber.optional(),
  message: Joi.String.optional(),
  services_interest: Joi.Array.items(
    Joi.String.valid(
      ...Object.values(ContactServicesInterest).map((s) => s.key)
    )
  )
    .min(1)
    .optional()
}).min(1)

export default {
  createContactRequestSchema,
  updateContactRequestBase
}
