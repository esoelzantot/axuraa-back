import Feature from '@models/feature.model.js'

import { IFeature } from '@interfaces/feature.interface.js'
import { findList, ListOptions } from '@utils/listing.js'

const populateFeatureData = <T>(query: any): Promise<T> => {
  return query.populate('SP_id')
}

const getFeatureById = async (id: string): Promise<IFeature | null> => {
  return await populateFeatureData(Feature.findById(id))
}

const getAllFeatures = async (
  options: ListOptions = { filter: {} }
): Promise<IFeature[]> => {
  return await populateFeatureData(findList(Feature, options))
}

const createFeature = async (feature: Partial<IFeature>): Promise<IFeature> => {
  const newFeature = await Feature.create(feature)
  return newFeature
}

const updateFeatureById = async (
  id: string,
  feature: Partial<IFeature>
): Promise<IFeature | null> => {
  const updatedFeature = Feature.findByIdAndUpdate(id, feature, {
    new: true,
    runValidators: true
  })
  return await populateFeatureData(updatedFeature)
}

const deleteFeatureById = async (id: string): Promise<IFeature | null> => {
  const deletedFeature = await Feature.findByIdAndDelete(id)
  return deletedFeature
}

export default {
  getFeatureById,
  getAllFeatures,
  createFeature,
  updateFeatureById,
  deleteFeatureById
}
