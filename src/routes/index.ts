import express from 'express'

import adminRoutes from './admin.routes.js'
import botRoutes from './bot.routes.js'
import clientRoutes from './client.routes.js'
import compressSpRoutes from './compressSp.routes.js'
import contactRequestRoutes from './contactRequest.routes.js'
import featureRoutes from './feature.routes.js'
import projectRoutes from './project.routes.js'
import roleRoutes from './role.routes.js'
import sectionRouts from './sections.routes.js'
import serviceRoutes from './service.routes.js'
import teamMemberRoutes from './teamMember.routes.js'
import technologyRoutes from './technology.routes.js'
import testimonialRoutes from './testimonial.routes.js'

const router = express.Router()

// Mount routes
router.use('/admins', adminRoutes)
router.use('/bot', botRoutes)
router.use('/roles', roleRoutes)
router.use('/projects', projectRoutes)
router.use('/services', serviceRoutes)
router.use('/testimonials', testimonialRoutes)
router.use('/features', featureRoutes)
router.use('/contact-requests', contactRequestRoutes)
router.use('/compress-sp', compressSpRoutes)
router.use('/clients', clientRoutes)
router.use('/technologies', technologyRoutes)
router.use('/team-members', teamMemberRoutes)
router.use('/site', sectionRouts)
export default router
