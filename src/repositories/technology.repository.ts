import Technology from '@models/technology.model.js'

import { ITechnology } from '@interfaces/technology.interface.js'
import { findList, ListOptions } from '@utils/listing.js'

const getTechnologyById = async (id: string): Promise<ITechnology | null> => {
  return await Technology.findById(id)
}

const getAllTechnologies = async (
  options: ListOptions = { filter: {} }
): Promise<ITechnology[]> => {
  return await findList(Technology, options)
}

const createTechnology = async (
  technology: Partial<ITechnology>
): Promise<ITechnology> => {
  const newTechnology = await Technology.create(technology)
  return newTechnology
}

const updateTechnologyById = async (
  id: string,
  technology: Partial<ITechnology>
): Promise<ITechnology | null> => {
  const updatedTechnology = await Technology.findByIdAndUpdate(id, technology, {
    new: true,
    runValidators: true
  })
  return updatedTechnology
}

const deleteTechnologyById = async (
  id: string
): Promise<ITechnology | null> => {
  const deletedTechnology = await Technology.findByIdAndDelete(id)
  return deletedTechnology
}

export default {
  getTechnologyById,
  getAllTechnologies,
  createTechnology,
  updateTechnologyById,
  deleteTechnologyById
}
