import Service from '@models/service.model.js'
import Technology from '@models/technology.model.js'
import serviceRepository from '@repositories/service.repository.js'
import { Request } from 'express'
import CreateError from 'http-errors'

import { replaceImage } from '@utils/images.js'
import { getListOptions, getPaginationInfo } from '@utils/listing.js'
import logger from '@utils/logger.js'
import { mergeLocalizedUpdate } from '@utils/mergeLocalized.js'
import { wantsAllLanguages } from '@utils/publicData.js'
import { ensureReferencesExist } from '@utils/references.js'
import { localizeData } from '@utils/rewriteLocalize.js'

// Inactive services are visible to admins only
const publicFilter = (req: Request): Record<string, unknown> =>
  (req as any).admin ? {} : { is_active: true }

const createService = async (req: Request): Promise<any> => {
  try {
    const serviceData = req.body

    logger.info('Creating new service', { lang: (req as any).lang })

    // Validate referenced IDs
    await ensureReferencesExist(
      Technology,
      serviceData.technologies_used,
      'Some technologies not found'
    )

    const service = await serviceRepository.createService(serviceData)

    logger.info(`Service created successfully: ${service._id}`)
    return {
      status: 'success',
      message: 'Service created successfully',
      data: service
    }
  } catch (error: any) {
    logger.error('Create service error:', error)
    throw error
  }
}

const getServiceById = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params
    const lang = (req as any).lang
    logger.info(`Getting service by ID: ${id}`, {
      lang
    })

    const service = await serviceRepository.getServiceById(id)
    if (!service || (!service.is_active && !(req as any).admin)) {
      logger.warn(`Service not found: ${id}`)
      throw CreateError(404, 'Service not found')
    }
    const localizedService = wantsAllLanguages(req)
      ? service.toObject()
      : localizeData(service.toObject(), lang)
    logger.info(`Service retrieved successfully: ${id}`)
    return {
      status: 'success',
      message: 'Service retrieved successfully',
      data: localizedService
    }
  } catch (error: any) {
    logger.error(`Get service by ID error for ${req.params.id}:`, error)
    throw error
  }
}

const getAllServices = async (req: Request): Promise<any> => {
  try {
    const lang = (req as any).lang
    logger.info('Getting all services', { lang })

    const list = getListOptions(req, publicFilter(req))
    const services = await serviceRepository.getAllServices(list)
    const localizedServices = services.map((service: any) =>
      wantsAllLanguages(req)
        ? service.toObject()
        : localizeData(service.toObject(), lang)
    )
    logger.info(`Retrieved ${services.length} services`)
    return {
      status: 'success',
      message: 'Services retrieved successfully',
      data: localizedServices,
      ...(await getPaginationInfo(Service, list))
    }
  } catch (error: any) {
    logger.error('Get all services error:', error)
    throw error
  }
}

const updateService = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params
    const updateData = req.body

    logger.info(`Updating service: ${id}`, { lang: (req as any).lang })

    await ensureReferencesExist(
      Technology,
      updateData.technologies_used,
      'Some technologies not found'
    )
    const service = await serviceRepository.updateServiceById(
      id,
      await mergeLocalizedUpdate(Service, id, updateData)
    )

    if (!service) {
      logger.warn(`Service not found for update: ${id}`)
      throw CreateError(404, 'Service not found')
    }

    logger.info(`Service updated successfully: ${id}`)
    return {
      status: 'success',
      message: 'Service updated successfully',
      data: service
    }
  } catch (error: any) {
    logger.error(`Update service error for ${req.params.id}:`, error)
    throw error
  }
}

const deleteService = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params

    logger.info(`Deleting service: ${id}`, { lang: (req as any).lang })

    const service = await serviceRepository.deleteServiceById(id)

    if (!service) {
      logger.warn(`Service not found for delete: ${id}`)
      throw CreateError(404, 'Service not found')
    }

    logger.info(`Service deleted successfully: ${id}`)
    return {
      status: 'success',
      message: 'Service deleted successfully',
      data: service
    }
  } catch (error: any) {
    logger.error(`Delete service error for ${req.params.id}:`, error)
    throw error
  }
}

const updateServiceIcon = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params

    logger.info(`Updating service icon: ${id}`, {
      lang: (req as any).lang
    })

    if (!req.file) {
      throw CreateError(400, 'No icon uploaded')
    }

    const service = await replaceImage({
      file: req.file,
      notFoundMessage: 'Service not found',
      findCurrent: () => Service.findById(id).exec(),
      getUrl: (current) => current.icon,
      save: (url) => serviceRepository.updateServiceById(id, { icon: url })
    })

    logger.info(`Service icon updated successfully: ${id}`)
    return {
      status: 'success',
      message: 'Service icon updated successfully',
      data: service
    }
  } catch (error: any) {
    logger.error(`Update service icon error for ${req.params.id}:`, error)
    throw error
  }
}

export default {
  createService,
  getServiceById,
  getAllServices,
  updateService,
  deleteService,
  updateServiceIcon
}
