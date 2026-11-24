import Joi from '@constants/joi.constant.js'

const createBotSchema = Joi.Object.keys({
  question: Joi.String.max(1000).required(),
  // Earlier messages, oldest first, so follow-up questions make sense
  history: Joi.Array.items(
    Joi.Object.keys({
      role: Joi.String.valid('user', 'assistant').required(),
      text: Joi.String.max(4000).required()
    })
  )
    .max(20)
    .optional()
})

export default {
  createBotSchema
}
