import { createRequire } from 'module'
import { Router } from 'express'

const require = createRequire(import.meta.url)
const homePartners = require('../constants/homePartners.json')
const homeTrackRecord = require('../constants/homeTrackRecord.json')
const aboutHistory = require('../constants/aboutHistory.json')
const contactInfo = require('../constants/contactInfo.json')

const router = Router()

router.get('/home/partners', (req, res) => {
  res.json(homePartners)
})

router.get('/home/track-record', (req, res) => {
  res.json(homeTrackRecord)
})
router.get('/about/history', (req, res) => {
  res.json(aboutHistory)
})

router.get('/contact', (req, res) => {
  res.json(contactInfo)
})

export default router
