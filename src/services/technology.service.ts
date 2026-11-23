import Service from '@models/service.model.js'
import TeamMember from '@models/teamMember.model.js'
import Technology from '@models/technology.model.js'
import technologyRepository from '@repositories/technology.repository.js'
import { Request } from 'express'
import CreateError from 'http-errors'

import { getListOptions, getPaginationInfo } from '@utils/listing.js'
import logger from '@utils/logger.js'
import { mergeLocalizedUpdate } from '@utils/mergeLocalized.js'
import { localizeFields } from '@utils/rewriteLocalize.js'
import { ensureNotInUse } from '@utils/usage.js'

const LOCALIZED_FIELDS = ['description']

const createTechnology = async (req: Request): Promise<any> => {
  try {
    const technologyData = req.body

    logger.info('Creating new technology', { lang: (req as any).lang })

    const technology =
      await technologyRepository.createTechnology(technologyData)

    logger.info(`Technology created successfully: ${technology._id}`)
    return {
      status: 'success',
      message: 'Technology created successfully',
      data: technology
    }
  } catch (error: any) {
    logger.error('Create technology error:', error)
    throw error
  }
}

const getTechnologyById = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params

    logger.info(`Getting technology by ID: ${id}`, {
      lang: (req as any).lang
    })

    const technology = await technologyRepository.getTechnologyById(id)
    if (!technology) {
      logger.warn(`Technology not found: ${id}`)
      throw CreateError(404, 'Technology not found')
    }

    logger.info(`Technology retrieved successfully: ${id}`)
    return {
      status: 'success',
      message: 'Technology retrieved successfully',
      data: localizeFields(req, technology, LOCALIZED_FIELDS)
    }
  } catch (error: any) {
    logger.error(`Get technology by ID error for ${req.params.id}:`, error)
    throw error
  }
}

const getAllTechnologies = async (req: Request): Promise<any> => {
  try {
    logger.info('Getting all technologies', { lang: (req as any).lang })

    const list = getListOptions(req)
    const technologies = await technologyRepository.getAllTechnologies(list)

    logger.info(`Retrieved ${technologies.length} technologies`)
    return {
      status: 'success',
      message: 'Technologies retrieved successfully',
      data: technologies.map((technology) =>
        localizeFields(req, technology, LOCALIZED_FIELDS)
      ),
      ...(await getPaginationInfo(Technology, list))
    }
  } catch (error: any) {
    logger.error('Get all technologies error:', error)
    throw error
  }
}

const updateTechnology = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params
    const updateData = req.body

    logger.info(`Updating technology: ${id}`, {
      lang: (req as any).lang
    })

    const technology = await technologyRepository.updateTechnologyById(
      id,
      await mergeLocalizedUpdate(Technology, id, updateData)
    )

    if (!technology) {
      logger.warn(`Technology not found for update: ${id}`)
      throw CreateError(404, 'Technology not found')
    }

    logger.info(`Technology updated successfully: ${id}`)
    return {
      status: 'success',
      message: 'Technology updated successfully',
      data: technology
    }
  } catch (error: any) {
    logger.error(`Update technology error for ${req.params.id}:`, error)
    throw error
  }
}

const deleteTechnology = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params

    logger.info(`Deleting technology: ${id}`, {
      lang: (req as any).lang
    })

    await ensureNotInUse([
      { model: Service, filter: { technologies_used: id }, label: 'services' },
      {
        model: TeamMember,
        filter: { technologies_used: id },
        label: 'team members'
      }
    ])
    const technology = await technologyRepository.deleteTechnologyById(id)

    if (!technology) {
      logger.warn(`Technology not found for delete: ${id}`)
      throw CreateError(404, 'Technology not found')
    }

    logger.info(`Technology deleted successfully: ${id}`)
    return {
      status: 'success',
      message: 'Technology deleted successfully',
      data: technology
    }
  } catch (error: any) {
    logger.error(`Delete technology error for ${req.params.id}:`, error)
    throw error
  }
}

export default {
  createTechnology,
  getTechnologyById,
  getAllTechnologies,
  updateTechnology,
  deleteTechnology
}
