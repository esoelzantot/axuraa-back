import Joi from '@constants/joi.constant.js'
import { CompressSPPriority } from '@enums/compressSP.enums.js'

const createCompressSPSchema = Joi.Object.keys({
  services_id: Joi.ObjectId.required(),
  projects_id: Joi.ObjectId.required(),
  priority: Joi.Number.valid(...Object.values(CompressSPPriority)).optional()
})

const updateCompressSPSchema = Joi.Object.keys({
  services_id: Joi.ObjectId.optional(),
  projects_id: Joi.ObjectId.optional(),
  priority: Joi.Number.valid(...Object.values(CompressSPPriority)).optional()
}).min(1)

export default {
  createCompressSPSchema,
  updateCompressSPSchema
}
