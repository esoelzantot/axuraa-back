import Joi from 'joi'
import JoiPhoneNumber from 'joi-phone-number'

const ExtendedJoi = Joi.extend(JoiPhoneNumber)
const ObjectId = ExtendedJoi.string().hex().length(24)
const Rating = ExtendedJoi.number().integer().min(1).max(10)
const Email = ExtendedJoi.string().email()
const URI = ExtendedJoi.string().uri({ scheme: ['http', 'https'] })
const DateISO = ExtendedJoi.date().iso()
const String = ExtendedJoi.string().trim()
const Number = ExtendedJoi.number().integer()
const Boolean = ExtendedJoi.boolean()
const Array = ExtendedJoi.array()
const Object = ExtendedJoi.object()
const Alternatives = ExtendedJoi.alternatives()
const PhoneNumber = ExtendedJoi.string()
  .phoneNumber({
    defaultCountry: 'EG',
    format: 'international'
  })
  .messages({
    'string.phoneNumber':
      'Invalid phone number — please enter a valid international number (e.g., +201234567890) if you from Egypt'
  })
const LocalizedText = ExtendedJoi.object({
  en: ExtendedJoi.string().trim().required(),
  // Empty clears the translation; updates keep it when the key is absent
  ar: ExtendedJoi.string().trim().allow('', null).optional()
})
// Text that used to be one plain string. Strings are still accepted and mean
// the same text in every language.
const FlexibleText = ExtendedJoi.alternatives().try(
  ExtendedJoi.string().trim(),
  LocalizedText
)
export default {
  ObjectId,
  Rating,
  Email,
  PhoneNumber,
  URI,
  DateISO,
  String,
  Number,
  Boolean,
  Array,
  Object,
  Alternatives,
  LocalizedText,
  FlexibleText
}
