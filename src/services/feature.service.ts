import { FeatureSP } from '@enums/feature.enum.js'
import Feature from '@models/feature.model.js'
import Project from '@models/project.model.js'
import Service from '@models/service.model.js'
import featureRepository from '@repositories/feature.repository.js'
import { Request } from 'express'
import CreateError from 'http-errors'

import { replaceImage } from '@utils/images.js'
import { getListOptions, getPaginationInfo } from '@utils/listing.js'
import logger from '@utils/logger.js'
import { mergeLocalizedUpdate } from '@utils/mergeLocalized.js'
import { wantsAllLanguages } from '@utils/publicData.js'
import { ensureReferencesExist } from '@utils/references.js'
import { localizeData } from '@utils/rewriteLocalize.js'

const assertParentExists = async (
  type: string,
  parentId: string
): Promise<void> => {
  if (type === FeatureSP.SERVICE) {
    await ensureReferencesExist(Service, parentId, 'Service not found')
  } else {
    await ensureReferencesExist(Project, parentId, 'Project not found')
  }
}

const createFeature = async (req: Request): Promise<any> => {
  try {
    const featureData = req.body

    logger.info('Creating new feature', { lang: (req as any).lang })

    // Joi validation handles the basics, but we need to verify references
    await assertParentExists(featureData.SP_type, featureData.SP_id)

    const feature = await featureRepository.createFeature(featureData)

    logger.info(`Feature created successfully: ${feature._id}`)
    return {
      status: 'success',
      message: 'Feature created successfully',
      data: feature
    }
  } catch (error: any) {
    logger.error('Create feature error:', error)
    throw error
  }
}

const getFeatureById = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params
    const lang = (req as any).lang
    logger.info(`Getting feature by ID: ${id}`, {
      lang
    })

    const feature = await featureRepository.getFeatureById(id)
    if (!feature) {
      logger.warn(`Feature not found: ${id}`)
      throw CreateError(404, 'Feature not found')
    }
    const localizedFeature = wantsAllLanguages(req)
      ? feature.toObject()
      : localizeData(feature.toObject(), lang)
    logger.info(`Feature retrieved successfully: ${id}`)
    return {
      status: 'success',
      message: 'Feature retrieved successfully',
      data: localizedFeature
    }
  } catch (error: any) {
    logger.error(`Get feature by ID error for ${req.params.id}:`, error)
    throw error
  }
}

const getAllFeatures = async (req: Request): Promise<any> => {
  try {
    const lang = (req as any).lang
    logger.info(`Getting all features`, {
      lang
    })
    const list = getListOptions(req)
    const features = await featureRepository.getAllFeatures(list)
    const plainFeatures = features.map((f) => f.toObject())
    const localizedFeature = wantsAllLanguages(req)
      ? plainFeatures
      : localizeData(plainFeatures, lang)
    logger.info(`Retrieved ${features.length} features`)
    return {
      status: 'success',
      message: 'Features retrieved successfully',
      data: localizedFeature,
      ...(await getPaginationInfo(Feature, list))
    }
  } catch (error: any) {
    logger.error('Get all features error:', error)
    throw error
  }
}

const updateFeature = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params
    const updateData = req.body

    logger.info(`Updating feature: ${id}`, { lang: (req as any).lang })

    if (updateData.SP_id || updateData.SP_type) {
      const current = await Feature.findById(id).select('SP_id SP_type')
      if (current) {
        await assertParentExists(
          updateData.SP_type ?? current.SP_type,
          updateData.SP_id ?? String(current.SP_id)
        )
      }
    }

    const feature = await featureRepository.updateFeatureById(
      id,
      await mergeLocalizedUpdate(Feature, id, updateData)
    )

    if (!feature) {
      logger.warn(`Feature not found for update: ${id}`)
      throw CreateError(404, 'Feature not found')
    }

    logger.info(`Feature updated successfully: ${id}`)
    return {
      status: 'success',
      message: 'Feature updated successfully',
      data: feature
    }
  } catch (error: any) {
    logger.error(`Update feature error for ${req.params.id}:`, error)
    throw error
  }
}

const deleteFeature = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params

    logger.info(`Deleting feature: ${id}`, { lang: (req as any).lang })

    const feature = await featureRepository.deleteFeatureById(id)

    if (!feature) {
      logger.warn(`Feature not found for delete: ${id}`)
      throw CreateError(404, 'Feature not found')
    }

    logger.info(`Feature deleted successfully: ${id}`)
    return {
      status: 'success',
      message: 'Feature deleted successfully',
      data: feature
    }
  } catch (error: any) {
    logger.error(`Delete feature error for ${req.params.id}:`, error)
    throw error
  }
}

const updateFeatureIcon = async (req: Request): Promise<any> => {
  const { id } = req.params

  if (!req.file) {
    throw CreateError(400, 'No icon uploaded')
  }

  const feature = await replaceImage({
    file: req.file,
    notFoundMessage: 'Feature not found',
    findCurrent: () => Feature.findById(id).exec(),
    getUrl: (current) => current.icon,
    save: (url) => featureRepository.updateFeatureById(id, { icon: url })
  })

  return {
    status: 'success',
    message: 'Feature icon updated successfully',
    data: feature
  }
}

export default {
  createFeature,
  getFeatureById,
  getAllFeatures,
  updateFeature,
  deleteFeature,
  updateFeatureIcon
}
