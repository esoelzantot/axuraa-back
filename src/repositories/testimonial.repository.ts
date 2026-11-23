import Testimonial from '@models/testimonial.model.js'

import { ITestimonial } from '@interfaces/testimonial.interface.js'
import { findList, ListOptions } from '@utils/listing.js'

const populateTestimonialData = <T>(query: any): Promise<T> => {
  return query.populate('client_id').populate('project_id')
}

const getTestimonialById = async (id: string): Promise<ITestimonial | null> => {
  return await populateTestimonialData(Testimonial.findById(id))
}

const getAllTestimonials = async (
  options: ListOptions = { filter: {} }
): Promise<ITestimonial[]> => {
  return await populateTestimonialData(findList(Testimonial, options))
}

const createTestimonial = async (
  testimonial: Partial<ITestimonial>
): Promise<ITestimonial> => {
  const newTestimonial = await Testimonial.create(testimonial)
  return newTestimonial
}

const updateTestimonialById = async (
  id: string,
  testimonial: Partial<ITestimonial>
): Promise<ITestimonial | null> => {
  const updatedTestimonial = Testimonial.findByIdAndUpdate(id, testimonial, {
    new: true,
    runValidators: true
  })
  return await populateTestimonialData(updatedTestimonial)
}

const deleteTestimonialById = async (
  id: string
): Promise<ITestimonial | null> => {
  const deletedTestimonial = await Testimonial.findByIdAndDelete(id)
  return deletedTestimonial
}

export default {
  getTestimonialById,
  getAllTestimonials,
  createTestimonial,
  updateTestimonialById,
  deleteTestimonialById
}
