import Client from '@models/client.model.js'
import Project from '@models/project.model.js'
import Testimonial from '@models/testimonial.model.js'
import clientRepository from '@repositories/client.repository.js'
import { Request } from 'express'
import CreateError from 'http-errors'

import { replaceImage } from '@utils/images.js'
import { getListOptions, getPaginationInfo } from '@utils/listing.js'
import logger from '@utils/logger.js'
import { mergeLocalizedUpdate } from '@utils/mergeLocalized.js'
import { hideContactDetails } from '@utils/publicData.js'
import { localizeFields } from '@utils/rewriteLocalize.js'
import { ensureNotInUse } from '@utils/usage.js'

// Embedded projects and testimonials keep both languages, as before
const LOCALIZED_FIELDS = ['name', 'company_name', 'country', 'description']

const createClient = async (req: Request): Promise<any> => {
  try {
    const clientData = req.body

    logger.info('Creating new client', { lang: (req as any).lang })

    const client = await clientRepository.createClient(clientData)

    logger.info(`Client created successfully: ${client._id}`)
    return {
      status: 'success',
      message: 'Client created successfully',
      data: client
    }
  } catch (error: any) {
    logger.error('Create client error:', error)
    throw error
  }
}

const getClientById = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params

    logger.info(`Getting client by ID: ${id}`, {
      lang: (req as any).lang
    })

    const client = await clientRepository.getClientById(id)
    if (!client) {
      logger.warn(`Client not found: ${id}`)
      throw CreateError(404, 'Client not found')
    }

    logger.info(`Client retrieved successfully: ${id}`)
    return {
      status: 'success',
      message: 'Client retrieved successfully',
      data: hideContactDetails(
        req,
        localizeFields(req, client, LOCALIZED_FIELDS)
      )
    }
  } catch (error: any) {
    logger.error(`Get client by ID error for ${req.params.id}:`, error)
    throw error
  }
}

const getAllClients = async (req: Request): Promise<any> => {
  try {
    logger.info('Getting all clients', { lang: (req as any).lang })

    const list = getListOptions(req)
    const clients = await clientRepository.getAllClients(list)

    logger.info(`Retrieved ${clients.length} clients`)
    return {
      status: 'success',
      message: 'Clients retrieved successfully',
      data: hideContactDetails(
        req,
        clients.map((client) => localizeFields(req, client, LOCALIZED_FIELDS))
      ),
      ...(await getPaginationInfo(Client, list))
    }
  } catch (error: any) {
    logger.error('Get all clients error:', error)
    throw error
  }
}

const updateClient = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params
    const updateData = req.body

    logger.info(`Updating client: ${id}`, { lang: (req as any).lang })

    const client = await clientRepository.updateClientById(
      id,
      await mergeLocalizedUpdate(Client, id, updateData)
    )

    if (!client) {
      logger.warn(`Client not found for update: ${id}`)
      throw CreateError(404, 'Client not found')
    }

    logger.info(`Client updated successfully: ${id}`)
    return {
      status: 'success',
      message: 'Client updated successfully',
      data: client
    }
  } catch (error: any) {
    logger.error(`Update client error for ${req.params.id}:`, error)
    throw error
  }
}

const deleteClient = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params

    logger.info(`Deleting client: ${id}`, { lang: (req as any).lang })

    await ensureNotInUse([
      { model: Project, filter: { client_id: id }, label: 'projects' },
      { model: Testimonial, filter: { client_id: id }, label: 'testimonials' }
    ])
    const client = await clientRepository.deleteClientById(id)

    if (!client) {
      logger.warn(`Client not found for delete: ${id}`)
      throw CreateError(404, 'Client not found')
    }

    logger.info(`Client deleted successfully: ${id}`)
    return {
      status: 'success',
      message: 'Client deleted successfully',
      data: client
    }
  } catch (error: any) {
    logger.error(`Delete client error for ${req.params.id}:`, error)
    throw error
  }
}

const updateClientImage = async (req: Request): Promise<any> => {
  const { id } = req.params

  logger.info(`Updating client image: ${id}`, {
    lang: (req as any).lang
  })

  if (!req.file) {
    throw CreateError(400, 'No image uploaded')
  }

  const client = await replaceImage({
    file: req.file,
    notFoundMessage: 'Client not found',
    findCurrent: () => Client.findById(id).exec(),
    getUrl: (current) => current.image_url,
    save: (url) => clientRepository.updateClientById(id, { image_url: url })
  })

  logger.info(`Client image updated successfully: ${id}`)
  return {
    status: 'success',
    message: 'Client image updated successfully',
    data: client
  }
}

export default {
  createClient,
  getClientById,
  getAllClients,
  updateClient,
  deleteClient,
  updateClientImage
}
