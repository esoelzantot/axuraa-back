import authenticate from '@middlewares/authentication.middleware.js'
import validateBodyMiddleware from '@middlewares/validateBody.middleware.js'
import siteSchemas from '@schemas/site.schemas.js'
import { Request, RequestHandler, Router } from 'express'

import siteService, { SiteSection } from '@services/site.service.js'
import { siteImageUpload } from '@utils/uploadFiles.js'

const router = Router()

const send =
  (handler: (req: Request) => any, status = 200): RequestHandler =>
  async (req, res, next) => {
    try {
      res.status(status).json(await handler(req))
    } catch (error) {
      next(error)
    }
  }

const sections: [string, SiteSection][] = [
  ['/home/partners', 'partners'],
  ['/home/track-record', 'trackRecord'],
  ['/about/history', 'history'],
  ['/contact', 'contact']
]

for (const [path, section] of sections) {
  router.get(
    path,
    send((req) => siteService.getSection(req, section))
  )
  router.put(
    path,
    authenticate,
    validateBodyMiddleware(siteSchemas[section]),
    send((req) => siteService.updateSection(req, section))
  )
}

router.get('/content', send(siteService.getContent))
router.put(
  '/content',
  authenticate,
  validateBodyMiddleware(siteSchemas.content),
  send(siteService.updateContent)
)

router.post(
  '/images',
  authenticate,
  siteImageUpload.single('image'),
  send(siteService.uploadImage, 201)
)

export default router
