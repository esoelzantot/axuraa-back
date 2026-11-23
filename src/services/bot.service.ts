import path from 'path'
import { fileURLToPath } from 'url'
import { Request } from 'express'

import { answerFromMd } from '@utils/botMd.js'
import logger from '@utils/logger.js'

const chatBotServices = async (req: Request): Promise<any> => {
  const lang = (req as any).lang
  logger.info('POST /api/v1/bot/ endpoint called', { lang })
  const __filename = fileURLToPath(import.meta.url)
  const __dirname = path.dirname(__filename)
  // const pdfPath = path.resolve(
  //   __dirname,
  //   lang === 'en' ? '../constants/sample.pdf' : '../constants/sample1.pdf'
  // )

  // const answer = await answerFromPdf(pdfPath, req.body.question as string, lang)
  const mdPath = path.resolve(__dirname, '../constants/chatEN.md')
  const answer = await answerFromMd(mdPath, req.body.question as string, lang)
  return {
    status: 'success',
    answer,
    lang
  }
}

export default {
  chatBotServices
}
