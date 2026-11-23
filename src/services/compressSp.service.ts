import CompressSP from '@models/compressSp.model.js'
import Project from '@models/project.model.js'
import Service from '@models/service.model.js'
import compressSpRepository from '@repositories/compressSp.repository.js'
import { Request } from 'express'
import CreateError from 'http-errors'

import { getListOptions, getPaginationInfo } from '@utils/listing.js'
import logger from '@utils/logger.js'
import { ensureReferencesExist } from '@utils/references.js'

const createCompressSP = async (req: Request): Promise<any> => {
  try {
    const compressSPData = req.body

    logger.info('Creating new compressSP', { lang: (req as any).lang })

    const service = await Service.findById(compressSPData.services_id)
    const project = await Project.findById(compressSPData.projects_id)
    if (!service) {
      throw CreateError(404, 'Service not found')
    } else if (!project) {
      throw CreateError(404, 'project not found')
    }

    const compressSP = await compressSpRepository.createCompressSP({
      ...compressSPData,
      services_id: service,
      projects_id: project
    })

    logger.info(`CompressSP created successfully: ${compressSP._id}`)
    return {
      status: 'success',
      message: 'CompressSP created successfully',
      data: compressSP
    }
  } catch (error: any) {
    logger.error('Create compressSP error:', error)
    throw error
  }
}

const getCompressSPById = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params

    logger.info(`Getting compressSP by ID: ${id}`, {
      lang: (req as any).lang
    })

    const compressSP = await compressSpRepository.getCompressSPById(id)
    if (!compressSP) {
      logger.warn(`CompressSP not found: ${id}`)
      throw CreateError(404, 'CompressSP not found')
    }

    logger.info(`CompressSP retrieved successfully: ${id}`)
    return {
      status: 'success',
      message: 'CompressSP retrieved successfully',
      data: compressSP
    }
  } catch (error: any) {
    logger.error(`Get compressSP by ID error for ${req.params.id}:`, error)
    throw error
  }
}

const getAllCompressSPs = async (req: Request): Promise<any> => {
  try {
    logger.info('Getting all compressSPs', { lang: (req as any).lang })

    const list = getListOptions(req)
    const compressSPs = await compressSpRepository.getAllCompressSPs(list)

    logger.info(`Retrieved ${compressSPs.length} compressSPs`)
    return {
      status: 'success',
      message: 'CompressSPs retrieved successfully',
      data: compressSPs,
      ...(await getPaginationInfo(CompressSP, list))
    }
  } catch (error: any) {
    logger.error('Get all compressSPs error:', error)
    throw error
  }
}

const updateCompressSP = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params
    const updateData = req.body

    logger.info(`Updating compressSP: ${id}`, {
      lang: (req as any).lang
    })

    await ensureReferencesExist(
      Service,
      updateData.services_id,
      'Service not found'
    )
    await ensureReferencesExist(
      Project,
      updateData.projects_id,
      'project not found'
    )
    const compressSP = await compressSpRepository.updateCompressSPById(
      id,
      updateData
    )

    if (!compressSP) {
      logger.warn(`CompressSP not found for update: ${id}`)
      throw CreateError(404, 'CompressSP not found')
    }

    logger.info(`CompressSP updated successfully: ${id}`)
    return {
      status: 'success',
      message: 'CompressSP updated successfully',
      data: compressSP
    }
  } catch (error: any) {
    logger.error(`Update compressSP error for ${req.params.id}:`, error)
    throw error
  }
}

const deleteCompressSP = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params

    logger.info(`Deleting compressSP: ${id}`, {
      lang: (req as any).lang
    })

    const compressSP = await compressSpRepository.deleteCompressSPById(id)

    if (!compressSP) {
      logger.warn(`CompressSP not found for delete: ${id}`)
      throw CreateError(404, 'CompressSP not found')
    }

    logger.info(`CompressSP deleted successfully: ${id}`)
    return {
      status: 'success',
      message: 'CompressSP deleted successfully',
      data: compressSP
    }
  } catch (error: any) {
    logger.error(`Delete compressSP error for ${req.params.id}:`, error)
    throw error
  }
}

export default {
  createCompressSP,
  getCompressSPById,
  getAllCompressSPs,
  updateCompressSP,
  deleteCompressSP
}
