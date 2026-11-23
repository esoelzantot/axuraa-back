import CompressSP from '@models/compressSp.model.js'

import { ICompressSP } from '@interfaces/compressSp.interface.js'
import { findList, ListOptions } from '@utils/listing.js'

const populateCompressSPData = <T>(query: any): Promise<T> => {
  return query.populate('services_id').populate('projects_id')
}

const getCompressSPById = async (id: string): Promise<ICompressSP | null> => {
  return await populateCompressSPData(CompressSP.findById(id))
}

const getAllCompressSPs = async (
  options: ListOptions = { filter: {} }
): Promise<ICompressSP[]> => {
  return await populateCompressSPData(findList(CompressSP, options))
}

const createCompressSP = async (
  compressSP: Partial<ICompressSP>
): Promise<ICompressSP> => {
  const newCompressSP = await CompressSP.create(compressSP)
  return newCompressSP
}

const updateCompressSPById = async (
  id: string,
  compressSP: Partial<ICompressSP>
): Promise<ICompressSP | null> => {
  const updatedCompressSP = CompressSP.findByIdAndUpdate(id, compressSP, {
    new: true,
    runValidators: true
  })
  return await populateCompressSPData(updatedCompressSP)
}

const deleteCompressSPById = async (
  id: string
): Promise<ICompressSP | null> => {
  const deletedCompressSP = await CompressSP.findByIdAndDelete(id)
  return deletedCompressSP
}

export default {
  getCompressSPById,
  getAllCompressSPs,
  createCompressSP,
  updateCompressSPById,
  deleteCompressSPById
}
