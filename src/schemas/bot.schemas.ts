import Joi from '@constants/joi.constant.js'

const createBotSchema = Joi.Object.keys({
  question: Joi.String.max(1000).required()
})

export default {
  createBotSchema
}
