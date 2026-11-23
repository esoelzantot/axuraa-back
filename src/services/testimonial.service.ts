import Client from '@models/client.model.js'
import Project from '@models/project.model.js'
import Testimonial from '@models/testimonial.model.js'
import testimonialRepository from '@repositories/testimonial.repository.js'
import { Request } from 'express'
import CreateError from 'http-errors'

import { getListOptions, getPaginationInfo } from '@utils/listing.js'
import logger from '@utils/logger.js'
import { mergeLocalizedUpdate } from '@utils/mergeLocalized.js'
import { hideContactDetails, wantsAllLanguages } from '@utils/publicData.js'
import { ensureReferencesExist } from '@utils/references.js'
import { localizeData } from '@utils/rewriteLocalize.js'

const assertReferencesExist = async (data: any): Promise<void> => {
  await ensureReferencesExist(Client, data.client_id, 'Client not found')
  await ensureReferencesExist(Project, data.project_id, 'Project not found')
}

const createTestimonial = async (req: Request): Promise<any> => {
  try {
    const testimonialData = req.body

    logger.info('Creating new testimonial', { lang: (req as any).lang })

    // Validate referenced IDs
    await assertReferencesExist(testimonialData)

    const testimonial =
      await testimonialRepository.createTestimonial(testimonialData)

    logger.info(`Testimonial created successfully: ${testimonial._id}`)
    return {
      status: 'success',
      message: 'Testimonial created successfully',
      data: testimonial
    }
  } catch (error: any) {
    logger.error('Create testimonial error:', error)
    throw error
  }
}

const getTestimonialById = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params
    const lang = (req as any).lang
    logger.info(`Getting testimonial by ID: ${id}`, { lang })

    const testimonial = await testimonialRepository.getTestimonialById(id)
    if (!testimonial) {
      logger.warn(`Testimonial not found: ${id}`)
      throw CreateError(404, 'Testimonial not found')
    }
    const localizedTestimonial = wantsAllLanguages(req)
      ? testimonial.toObject()
      : localizeData(testimonial.toObject(), lang)
    logger.info(`Testimonial retrieved successfully: ${id}`)
    return {
      status: 'success',
      message: 'Testimonial retrieved successfully',
      data: hideContactDetails(req, localizedTestimonial)
    }
  } catch (error: any) {
    logger.error(`Get testimonial by ID error for ${req.params.id}:`, error)
    throw error
  }
}

const getAllTestimonials = async (req: Request): Promise<any> => {
  try {
    const lang = (req as any).lang
    logger.info('Getting all testimonials', { lang })

    const list = getListOptions(req)
    const testimonials = await testimonialRepository.getAllTestimonials(list)
    const localizedTestimonials = testimonials.map((testimonial) =>
      wantsAllLanguages(req)
        ? testimonial.toObject()
        : localizeData(testimonial.toObject(), lang)
    )
    logger.info(`Retrieved ${testimonials.length} testimonials`)
    return {
      status: 'success',
      message: 'Testimonials retrieved successfully',
      data: hideContactDetails(req, localizedTestimonials),
      ...(await getPaginationInfo(Testimonial, list))
    }
  } catch (error: any) {
    logger.error('Get all testimonials error:', error)
    throw error
  }
}

const updateTestimonial = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params
    const updateData = req.body

    logger.info(`Updating testimonial: ${id}`, {
      lang: (req as any).lang
    })

    await assertReferencesExist(updateData)
    const testimonial = await testimonialRepository.updateTestimonialById(
      id,
      await mergeLocalizedUpdate(Testimonial, id, updateData)
    )

    if (!testimonial) {
      logger.warn(`Testimonial not found for update: ${id}`)
      throw CreateError(404, 'Testimonial not found')
    }

    logger.info(`Testimonial updated successfully: ${id}`)
    return {
      status: 'success',
      message: 'Testimonial updated successfully',
      data: testimonial
    }
  } catch (error: any) {
    logger.error(`Update testimonial error for ${req.params.id}:`, error)
    throw error
  }
}

const deleteTestimonial = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params

    logger.info(`Deleting testimonial: ${id}`, {
      lang: (req as any).lang
    })

    const testimonial = await testimonialRepository.deleteTestimonialById(id)

    if (!testimonial) {
      logger.warn(`Testimonial not found for delete: ${id}`)
      throw CreateError(404, 'Testimonial not found')
    }

    logger.info(`Testimonial deleted successfully: ${id}`)
    return {
      status: 'success',
      message: 'Testimonial deleted successfully',
      data: testimonial
    }
  } catch (error: any) {
    logger.error(`Delete testimonial error for ${req.params.id}:`, error)
    throw error
  }
}

export default {
  createTestimonial,
  getTestimonialById,
  getAllTestimonials,
  updateTestimonial,
  deleteTestimonial
}
