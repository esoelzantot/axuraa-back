import CompressSP from '@models/compressSp.model.js'
import Feature from '@models/feature.model.js'
import Service from '@models/service.model.js'

import { IService } from '@interfaces/service.interface.js'
import { findList, ListOptions } from '@utils/listing.js'

const populateServiceData = <T>(query: any): Promise<T> => {
  return query
    .populate({ path: 'technologies_used', select: 'name -_id' })
    .populate({
      path: 'projects',
      options: {
        sort: { priority: -1 }
      },
      populate: {
        path: 'projects_id',
        select: '-technology_stack -SP_id',
        populate: {
          path: 'testimonials'
        }
      }
    })
    .populate({
      path: 'features',
      select: 'title description icon -SP_id'
    })
}

const getServiceById = async (id: string): Promise<IService | null> => {
  return await populateServiceData(Service.findById(id))
}

const getAllServices = async (
  options: ListOptions = { filter: {} }
): Promise<IService[]> => {
  return await populateServiceData(findList(Service, options))
}

const createService = async (service: Partial<IService>): Promise<IService> => {
  const newService = await Service.create(service)
  return newService
}

const updateServiceById = async (
  id: string,
  service: Partial<IService>
): Promise<IService | null> => {
  const updatedService = Service.findByIdAndUpdate(id, service, {
    new: true,
    runValidators: true
  })
  return await populateServiceData(updatedService)
}

const deleteServiceById = async (id: string): Promise<IService | null> => {
  if (!(await Service.exists({ _id: id }))) return null

  // Children first: if a step fails the service still exists and the request
  // can be retried
  await Feature.deleteMany({ SP_id: id })
  await CompressSP.deleteMany({ services_id: id })
  return await Service.findByIdAndDelete(id)
}

export default {
  getServiceById,
  getAllServices,
  createService,
  updateServiceById,
  deleteServiceById
}
