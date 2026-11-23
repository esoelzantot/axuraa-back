const fs = require('fs')
const path = require('path')

// Read JSON file
const jsonPath = path.join(__dirname, 'Axuraa API Backend00.apidog.json')
if (!fs.existsSync(jsonPath)) {
  console.error(`Error: File not found at ${jsonPath}`)
  process.exit(1)
}
const apidog = JSON.parse(fs.readFileSync(jsonPath, 'utf8'))

// Read all markdown files and standardize line endings to \n
function readMd(filename) {
  const fullPath = path.join(__dirname, filename)
  if (!fs.existsSync(fullPath)) return null
  return fs.readFileSync(fullPath, 'utf8').replace(/\r\n/g, '\n')
}

const mdFiles = {
  'admin': readMd('admin-api.md'),
  'bot': readMd('bot-api.md'),
  'clients': readMd('client-api.md'),
  'compress-sp': readMd('compress-sp-api.md'),
  'contact-requests': readMd('contact-request-api.md'),
  'features': readMd('feature-api.md'),
  'projects': readMd('project-api.md'),
  'roles': readMd('role-api.md'),
  'sections': readMd('sections-api.md'),
  'services': readMd('service-api.md'),
  'team-members': readMd('team-member-api.md'),
  'technologies': readMd('technology-api.md'),
  'testimonials': readMd('testimonial-api.md')
}

// Extract folder overview (all parts except API Endpoints)
function extractFolderOverview(mdContent) {
  if (!mdContent) return ''
  const parts = mdContent.split(/\n---+\n/)
  const resultParts = []
  for (let part of parts) {
    if (part.includes('## API Endpoints')) {
      const subParts = part.split(/## API Endpoints/)
      if (subParts[0].trim()) resultParts.push(subParts[0].trim())
      continue
    }
    if (part.trim()) resultParts.push(part.trim())
  }
  return resultParts.join('\n\n---\n\n').trim()
}

// Extract endpoint doc (find section containing Method and Path)
function extractEndpointDoc(mdContent, endpointPath, method) {
  if (!mdContent) return ''
  const normalizedPath = endpointPath.startsWith('/api/v1')
    ? endpointPath
    : `/api/v1${endpointPath}`
  const parts = mdContent.split(/\n---+\n/)

  for (let part of parts) {
    const trimmed = part.trim()
    // Pattern to match URL line: **URL:** `METHOD /api/v1/path`
    const urlPattern = new RegExp(
      `\\*\\*URL:\\*\\*\\s*\`${method}\\s+${normalizedPath}\``,
      'i'
    )
    if (urlPattern.test(trimmed)) {
      return trimmed
    }
  }
  return ''
}

// Recursive process
function processItems(items, currentMdKey) {
  if (!items) return

  const folderMap = {
    'Admin': 'admin',
    'admin': 'admin',
    'bot': 'bot',
    'Bot': 'bot',
    'clients': 'clients',
    'clients ': 'clients',
    'Client': 'clients',
    'compress-sp': 'compress-sp',
    'contact-requests': 'contact-requests',
    'Contact Request': 'contact-requests',
    'Feature': 'features',
    'features': 'features',
    'Project': 'projects',
    'projects': 'projects',
    'Roles': 'roles',
    'roles': 'roles',
    'Sections': 'sections',
    'sections': 'sections',
    'Service': 'services',
    'services': 'services',
    'Team Member': 'team-members',
    'team-members': 'team-members',
    'Technologies': 'technologies',
    'technologies': 'technologies',
    'Testimonials': 'testimonials',
    'testimonials': 'testimonials'
  }

  for (let item of items) {
    let mdKey = currentMdKey
    const itemName = item.name ? item.name.trim() : ''

    // Switch context if folder name matches
    if (item.items && folderMap[itemName]) {
      mdKey = folderMap[itemName]
      console.log(`Folder: "${itemName}" -> Context: ${mdKey}`)
    }

    // Update folder description
    if (item.items && mdKey && mdFiles[mdKey]) {
      item.description = extractFolderOverview(mdFiles[mdKey])
    }

    // Update API description
    if (
      item.api &&
      item.api.description !== undefined &&
      mdKey &&
      mdFiles[mdKey]
    ) {
      const doc = extractEndpointDoc(
        mdFiles[mdKey],
        item.api.path,
        item.api.method
      )
      if (doc) {
        item.api.description = doc
        console.log(`  API: ${item.api.method} ${item.api.path}`)
      }
    }

    // Recurse
    if (item.items) {
      processItems(item.items, mdKey)
    }
  }
}

function run() {
  console.log('Starting refactor...')
  if (apidog.apiCollection) {
    processItems(apidog.apiCollection, null)
  }
  fs.writeFileSync(jsonPath, JSON.stringify(apidog, null, 2), 'utf8')
  console.log('Finished! JSON updated.')
}

run()
