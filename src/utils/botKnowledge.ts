import fs from 'fs/promises'
import { createRequire } from 'module'
import path from 'path'
import { fileURLToPath } from 'url'
import Project from '@models/project.model.js'
import Service from '@models/service.model.js'
import SiteContent from '@models/siteContent.model.js'

import logger from '@utils/logger.js'
import { localizeData } from '@utils/rewriteLocalize.js'

const require = createRequire(import.meta.url)
const defaultContact = require('../constants/contactInfo.json')

const KNOWLEDGE_FILE = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../constants/chatEN.md'
)

////////////////////////////////////////////////////////
// ------------------ KNOWLEDGE FILE ------------------
////////////////////////////////////////////////////////

interface Section {
  title: string
  text: string
  titleTokens: Set<string>
  tokens: Set<string>
}

const STOP_WORDS = new Set(
  `a an and are as at be by can could do does for from give have how i in is it
  me my of on or our please tell that the this to us want we what which who why
  will with would you your about need there any
  ما ماذا من في على عن هل هو هي هم انا انت احنا كيف ايه اي ازاي عايز عاوز اريد
  محتاج ممكن لو هذا هذه ده دي اللي التي الذي مع او و يا لي لكم عندكم تقدموا
  تقدمون بتقدموا كم كام متى امتى فين اين`.split(/\s+/)
)

/** Removes diacritics and spelling variants, so Arabic words compare equal */
const normalize = (text: string): string =>
  text
    .toLowerCase()
    .normalize('NFKC')
    .replace(/[ً-ٰٟـ]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')

const tokenize = (text: string): string[] =>
  (normalize(text).match(/[\p{L}\p{M}\p{N}]+/gu) ?? [])
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token))
    // a light plural stem: apps/app, systems/system
    .map((token) => (/^[a-z]{4,}s$/.test(token) ? token.slice(0, -1) : token))

/**
 * The file is English. These words lead questions in Arabic (formal and
 * Egyptian), and common synonyms, to the right sections without another AI call.
 */
const ALIASES: [RegExp, string][] = [
  [/موقع|مواقع|ويب|website|landing|صفح[هة]/, 'web development'],
  [
    /موبايل|جوال|هاتف|ابليكيشن|تطبيق|اندرويد|ايفون|app\b|apps\b/,
    'mobile applications'
  ],
  [
    /متجر|متاجر|تجار[هة]|اون ?لاين|ستور|مبيعات|\bshop\b|\bstore\b/,
    'commerce online store'
  ],
  [
    /ذكاء|روبوت|بوت|\bai\b|chatbot|machine learning|اتمت/,
    'ai solutions chatbot'
  ],
  [/تصميم|واجه|يو ?اي|\bui\b|\bux\b|\bdesign/, 'ui ux design'],
  [
    /مخازن|مخزون|موارد|محاسب|رواتب|حسابات|\berp\b/,
    'erp enterprise resource planning'
  ],
  [/كاشير|نقاط البيع|نقط[هة] بيع|\bpos\b|cashier/, 'pos point sale'],
  [/حجز|حجوزات|مواعيد|عياد|booking|appointment|clinic/, 'booking systems'],
  [
    /كورس|تعليم|اكاديمي|دورات|مدرس|\blms\b|course|academy/,
    'lms learning management'
  ],
  [/اشتراك|\bsaas\b|subscription/, 'saas software service'],
  [/سيرفر|استضاف|سحاب|نشر|\bcloud|hosting|deploy/, 'cloud deployment'],
  [/سيو|محركات البحث|\bseo\b|google rank/, 'seo optimization'],
  [/سطح المكتب|ويندوز|ديسكتوب|desktop|windows/, 'desktop development'],
  [/تحليل|analysis/, 'system analysis design'],
  [/مخصص|خاص بي|custom|bespoke/, 'custom software tailored'],
  [
    /خطوات|مراحل|طريق[هة] العمل|مد[هة]|يستغرق|بيخلص|وقت|process|how long|steps|timeline/,
    'development process'
  ],
  [/مميز|ليه انتو|لماذا|اختار|why|better|different/, 'choose'],
  [/مجال|قطاع|مطعم|عقار|industr|sector/, 'industries serve'],
  [/رؤي[هة]|رساله|رساله الشرك|mission|vision/, 'mission vision'],
  [/دعم|صيان|support|maintenance/, 'maintenance support']
]

const loadSections = async (): Promise<Section[]> => {
  const text = (await fs.readFile(KNOWLEDGE_FILE, 'utf8')).replace(
    /\r\n/g,
    '\n'
  )
  const sections: Section[] = []
  let parent = ''

  for (const part of text.split(/\n(?=#{1,2} )/)) {
    const [heading, ...rest] = part.split('\n')
    const name = heading.replace(/^#+\s*/, '').trim()
    if (heading.startsWith('# ')) parent = name
    const title = heading.startsWith('## ') ? `${parent} > ${name}` : name
    const body = rest
      .join('\n')
      .replace(/^---$/gm, '')
      .replace(/\n{3,}/g, '\n\n')
      .trim()
    if (!body) continue
    sections.push({
      title,
      text: body,
      titleTokens: new Set(tokenize(name)),
      tokens: new Set(tokenize(body))
    })
  }
  return sections
}

// The file only changes on deployment, so it is read once
let sectionsPromise: Promise<Section[]> | null = null

const getSections = async (): Promise<Section[]> => {
  sectionsPromise ??= loadSections()
  try {
    return await sectionsPromise
  } catch (error) {
    sectionsPromise = null
    throw error
  }
}

const MAX_SECTIONS = 3
const MAX_SECTION_CHARS = 1500

/** The sections of the file that fit the question best; may be empty */
export const findSections = async (query: string): Promise<string> => {
  const sections = await getSections()
  const normalized = normalize(query)
  const expanded = ALIASES.filter(([pattern]) => pattern.test(normalized))
    .map(([, words]) => words)
    .join(' ')
  const direct = new Set(tokenize(query))
  const wanted = new Set([...direct, ...tokenize(expanded)])

  return sections
    .map((section) => {
      let score = 0
      for (const token of wanted) {
        // Words in a heading say what the section is about
        if (section.titleTokens.has(token)) score += 4
        else if (section.tokens.has(token)) score += direct.has(token) ? 1 : 0.5
      }
      return { section, score }
    })
    .filter(({ score }) => score >= 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_SECTIONS)
    .map(
      ({ section }) =>
        `### ${section.title}\n${section.text.slice(0, MAX_SECTION_CHARS)}`
    )
    .join('\n\n')
}

/** Names of everything in the file, so the assistant always knows the range */
const getServiceNames = async (): Promise<string> =>
  (await getSections())
    .filter((s) => s.title.startsWith('Our Services > '))
    .map((s) => s.title.replace('Our Services > ', ''))
    .join(', ')

////////////////////////////////////////////////////////
// --------------------- LIVE DATA ---------------------
////////////////////////////////////////////////////////

const LIVE_TTL_MS = 60 * 1000
const MAX_SERVICES = 25
const MAX_PROJECTS = 12

interface LiveData {
  services: any[]
  projects: any[]
  contact: any
}

let live: { data: LiveData; until: number } | null = null

const getLiveData = async (): Promise<LiveData> => {
  if (live && live.until > Date.now()) return live.data
  const [services, projects, contact] = await Promise.all([
    Service.find({ is_active: true })
      .select('title subtitle type packages')
      .limit(MAX_SERVICES)
      .lean(),
    Project.find()
      .select('title subTitle url_deployment')
      .sort({ _id: -1 })
      .limit(MAX_PROJECTS)
      .lean(),
    SiteContent.findOne({ key: 'section:contact' }).lean()
  ])
  const data = {
    services,
    projects,
    contact: (contact as any)?.value ?? defaultContact
  }
  live = { data, until: Date.now() + LIVE_TTL_MS }
  return data
}

const short = (value: unknown, max = 140): string => {
  const text = String(value ?? '')
    .replace(/\s+/g, ' ')
    .trim()
  return text.length > max ? `${text.slice(0, max)}…` : text
}

const describeService = (service: any): string => {
  const packages = (service.packages ?? [])
    .map(
      (p: any) =>
        `${short(p.title, 60)}${p.price ? ` = ${short(p.price, 60)}` : ''}`
    )
    .join('; ')
  return [
    `- ${short(service.title, 80)} (${service.type})`,
    service.subtitle && `: ${short(service.subtitle)}`,
    packages && ` | Packages: ${packages}`
  ]
    .filter(Boolean)
    .join('')
}

const describeContact = (contact: any): string =>
  [
    contact.phone && `Phone: ${short(contact.phone, 40)}`,
    ...(contact.emails ?? []).map(
      (e: any) => `Email (${short(e.name, 30)}): ${short(e.email, 80)}`
    ),
    ...(contact.socialLinks ?? []).map(
      (l: any) => `${short(l.name, 30)}: ${short(l.url, 120)}`
    )
  ]
    .filter(Boolean)
    .join('\n')

/** What is always true about the company, including what admins last saved */
export const getCompanyFacts = async (lang: string): Promise<string> => {
  const parts = [
    'Axuraa is a software company that builds modern web applications, AI-powered systems and scalable digital solutions for businesses and startups. Slogan: "Code the change. Play the future."',
    `Areas of work: ${await getServiceNames()}.`
  ]
  try {
    const data = localizeData(await getLiveData(), lang) as LiveData
    if (data.services.length) {
      parts.push(
        `Services on the website:\n${data.services.map(describeService).join('\n')}`
      )
    }
    parts.push(
      data.projects.length
        ? `Projects on the website:\n${data.projects
            .map(
              (p) =>
                `- ${short(p.title, 80)}${p.subTitle ? `: ${short(p.subTitle)}` : ''}`
            )
            .join('\n')}`
        : 'Projects: none are listed on the website yet.'
    )
    parts.push(`Contact:\n${describeContact(data.contact)}`)
  } catch (error: any) {
    // The assistant still works with the file
    logger.error(`Chatbot cannot load live data: ${error?.message}`)
    parts.push(`Contact:\n${describeContact(defaultContact)}`)
  }
  return parts.join('\n\n')
}
