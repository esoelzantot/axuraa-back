import botControllers from '@controllers/bot.controller.js'
import { botLimiter } from '@middlewares/rateLimit.middleware.js'
import validateBodyMiddleware from '@middlewares/validateBody.middleware.js'
import botSchemas from '@schemas/bot.schemas.js'
import express from 'express'

const router = express.Router()
router.post(
  '/',
  botLimiter,
  validateBodyMiddleware(botSchemas.createBotSchema),
  botControllers.ChatbotController
)
export default router
