const fs = require('fs')
const path = require('path')

const openApiFilePath = path.join(__dirname, 'backend.openapi.json')
const openApi = JSON.parse(fs.readFileSync(openApiFilePath, 'utf8'))

const docsMapping = {
  '/bot': 'bot-api.md',
  '/clients': 'client-api.md',
  '/projects': 'project-api.md',
  '/services': 'service-api.md',
  '/contact-requests': 'contact-request-api.md',
  '/features': 'feature-api.md',
  '/site': 'sections-api.md'
}

// Map to hold content of md files
const mdFiles = {}

Object.values(docsMapping).forEach((file) => {
  if (!mdFiles[file]) {
    try {
      mdFiles[file] = fs.readFileSync(path.join(__dirname, file), 'utf8')
    } catch (e) {
      console.warn(`Warning: Could not read ${file}`)
    }
  }
})

function getMdContentForEndpoint(mdContent, url, method) {
  if (!mdContent) return null

  let searchPath = url.replace(/\{([^}]+)\}/g, ':$1') // Convert {id} to :id

  const searchString = `**URL:** \`${method.toUpperCase()} /api/v1${searchPath}\``

  const lines = mdContent.split('\n')
  let capturedDescription = ''
  let found = false
  let capturing = false

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]

    if (line.includes(searchString)) {
      found = true
      capturing = true
      capturedDescription += line + '\n'
      continue
    }

    if (capturing) {
      if (line.trim().startsWith('---') || line.trim().startsWith('# ')) {
        break
      }
      if (line.includes('**URL:** `') && line !== searchString) {
        break
      }
      capturedDescription += line + '\n'
    }
  }

  return found ? capturedDescription.trim() : null
}

const definitions = {
  localizedText: {
    type: 'object',
    properties: {
      en: { type: 'string' },
      ar: { type: 'string' }
    }
  }
}

const schemas = {
  bot: {
    type: 'object',
    properties: {
      status: { type: 'string', example: 'success' },
      answer: { type: 'string', example: 'AI Answer' },
      lang: { type: 'string', example: 'en' }
    }
  },
  service: {
    type: 'object',
    properties: {
      status: { type: 'string', example: 'success' },
      data: {
        type: 'object',
        properties: {
          service: {
            type: 'object',
            properties: {
              _id: { type: 'string' },
              title: definitions.localizedText,
              description: definitions.localizedText,
              subtitle: definitions.localizedText,
              what_we_do: {
                type: 'object',
                properties: {
                  description: definitions.localizedText,
                  units: { type: 'array', items: definitions.localizedText }
                }
              }
            }
          }
        }
      }
    }
  },
  project: {
    type: 'object',
    properties: {
      status: { type: 'string', example: 'success' },
      data: {
        type: 'object',
        properties: {
          project: {
            type: 'object',
            properties: {
              _id: { type: 'string' },
              title: definitions.localizedText,
              subTitle: definitions.localizedText,
              overview: definitions.localizedText,
              case_study_results: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    value: { type: 'string' },
                    description: definitions.localizedText
                  }
                }
              }
            }
          }
        }
      }
    }
  },
  feature: {
    type: 'object',
    properties: {
      status: { type: 'string', example: 'success' },
      data: {
        type: 'object',
        properties: {
          feature: {
            type: 'object',
            properties: {
              _id: { type: 'string' },
              title: definitions.localizedText,
              description: definitions.localizedText
            }
          }
        }
      }
    }
  },
  delete: {
    type: 'object',
    properties: {
      status: { type: 'string', example: 'success' },
      message: { type: 'string', example: 'Deleted successfully' }
    }
  },
  generalList: {
    type: 'object',
    properties: {
      status: { type: 'string', example: 'success' },
      data: { type: 'object' }
    }
  }
}

Object.keys(openApi.paths).forEach((apiPath) => {
  let relevantDoc = null
  let moduleName = ''

  for (const [key, value] of Object.entries(docsMapping)) {
    if (apiPath.startsWith(key)) {
      relevantDoc = value
      moduleName = key.replace('/', '')
      break
    }
  }

  if (relevantDoc && mdFiles[relevantDoc]) {
    const pathItem = openApi.paths[apiPath]

    Object.keys(pathItem).forEach((method) => {
      if (['get', 'post', 'put', 'delete', 'patch'].includes(method)) {
        const operation = pathItem[method]

        const newDescription = getMdContentForEndpoint(
          mdFiles[relevantDoc],
          apiPath,
          method
        )
        if (newDescription) {
          operation.description = newDescription
        }

        // Update Schema logic
        if (!operation.responses['200'])
          operation.responses['200'] = {
            description: '',
            content: { 'application/json': {} }
          }
        if (!operation.responses['200'].content['application/json'])
          operation.responses['200'].content['application/json'] = {}

        let schemaToUse = schemas.generalList

        if (
          moduleName === 'services' &&
          (method === 'post' ||
            method === 'put' ||
            (method === 'get' && apiPath.includes('{id}')))
        ) {
          schemaToUse = schemas.service
        } else if (
          moduleName === 'projects' &&
          (method === 'post' ||
            method === 'put' ||
            (method === 'get' && apiPath.includes('{id}')))
        ) {
          schemaToUse = schemas.project
        } else if (
          moduleName === 'features' &&
          (method === 'post' ||
            method === 'put' ||
            (method === 'get' && apiPath.includes('{id}')))
        ) {
          schemaToUse = schemas.feature
        } else if (method === 'delete') {
          schemaToUse = schemas.delete
        }

        // If specific schema matched, apply it. Otherwise kept general.
        // Ideally I would define schemas for Lists too, but for now focusing on detailing the objects requested by user.
        if (schemaToUse !== schemas.generalList) {
          operation.responses['200'].content['application/json'].schema =
            schemaToUse
        }
      }
    })
  }
})

fs.writeFileSync(openApiFilePath, JSON.stringify(openApi, null, 2), 'utf8')
console.log('Backend OpenAPI updated descriptions and schemas successfully.')
