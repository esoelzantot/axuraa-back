import Joi from '@constants/joi.constant.js'
import { TechnologyType } from '@enums/technology.enums.js'

const createTechnologySchema = Joi.Object.keys({
  name: Joi.String.required(),
  type: Joi.String.valid(...Object.values(TechnologyType)).required(),
  version: Joi.String.optional(),
  description: Joi.FlexibleText.optional()
})

const updateTechnologySchema = Joi.Object.keys({
  name: Joi.String.optional(),
  type: Joi.String.valid(...Object.values(TechnologyType)).optional(),
  version: Joi.String.optional().allow(null),
  description: Joi.FlexibleText.optional().allow(null)
}).min(1)

export default {
  createTechnologySchema,
  updateTechnologySchema
}
