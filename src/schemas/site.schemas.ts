import Joi from '@constants/joi.constant.js'

const list = (item: any) => Joi.Array.items(item).max(200).required()

const partners = Joi.Object.keys({
  title: Joi.LocalizedText.required(),
  partners: list(
    Joi.Object.keys({
      id: Joi.Number.required(),
      name: Joi.LocalizedText.required(),
      icon: Joi.String.allow('').optional(),
      website: Joi.URI.allow('').optional()
    })
  )
})

const trackRecord = Joi.Object.keys({
  title: Joi.LocalizedText.required(),
  records: list(
    Joi.Object.keys({
      id: Joi.Number.required(),
      label: Joi.LocalizedText.required(),
      value: Joi.Number.min(0).required(),
      icon: Joi.String.allow('').optional(),
      suffix: Joi.String.valid('', '%', '+').optional()
    })
  )
})

const history = Joi.Object.keys({
  title: Joi.LocalizedText.required(),
  timeline: list(
    Joi.Object.keys({
      year: Joi.String.required(),
      title: Joi.LocalizedText.required(),
      description: Joi.LocalizedText.required()
    })
  )
})

const contact = Joi.Object.keys({
  title: Joi.LocalizedText.required(),
  emails: list(
    Joi.Object.keys({
      name: Joi.LocalizedText.required(),
      email: Joi.Email.required(),
      description: Joi.LocalizedText.optional().allow(null),
      icon: Joi.String.allow('').optional()
    })
  ),
  phone: Joi.String.allow('').required(),
  socialLinks: list(
    Joi.Object.keys({
      name: Joi.String.required(),
      url: Joi.URI.required(),
      icon: Joi.String.allow('').optional()
    })
  )
})

// A text, a list of texts, or a list of blocks (legal pages, steps)
const textValue = Joi.Alternatives.try(
  Joi.String.allow('').max(20000),
  Joi.Array.max(200)
)

// Entries are a list because keys contain dots, which the request sanitizer
// removes from object keys
const content = Joi.Object.keys({
  entries: Joi.Array.items(
    Joi.Object.keys({
      key: Joi.String.pattern(/^[A-Za-z][\w-]*(\.[\w-]+)*$/)
        .max(120)
        .required(),
      // null restores the text built into the website
      value: Joi.Object.keys({
        en: textValue.required(),
        ar: textValue.optional()
      })
        .allow(null)
        .required()
    })
  )
    .min(1)
    .max(500)
    .required()
})

export default { partners, trackRecord, history, contact, content }
