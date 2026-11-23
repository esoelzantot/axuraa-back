import { NextFunction, Request, Response } from 'express'

import botservices from '../services/bot.service.js'

const ChatbotController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await botservices.chatBotServices(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

export default {
  ChatbotController
}
