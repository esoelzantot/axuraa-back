import CompressSP from '@models/compressSp.model.js'
import Feature from '@models/feature.model.js'
import Project from '@models/project.model.js'
import Testimonial from '@models/testimonial.model.js'

import { IProject } from '@interfaces/project.interface.js'
import { findList, ListOptions } from '@utils/listing.js'

const populateProjectData = <T>(query: any): Promise<T> => {
  return query
    .populate('client_id')
    .populate({ path: 'team_members', select: '_id name bio' })
    .populate({
      path: 'services',
      select: 'services_id',
      populate: {
        path: 'services_id',
        select: 'title subtitle'
      }
    })
    .populate({
      path: 'testimonials',
      select: 'message',
      populate: {
        path: 'client_id',
        select: 'image_url name description company_name'
      }
    })
    .populate({
      path: 'features',
      select: 'title description icon -SP_id'
    })
}

const getProjectById = async (id: string): Promise<IProject | null> => {
  return await populateProjectData(Project.findById(id))
}

const getAllProjects = async (
  options: ListOptions = { filter: {} }
): Promise<IProject[]> => {
  return await populateProjectData(findList(Project, options))
}

const createProject = async (project: Partial<IProject>): Promise<IProject> => {
  const newProject = await Project.create(project)
  return newProject
}

const updateProjectById = async (
  id: string,
  project: Partial<IProject>
): Promise<IProject | null> => {
  const updatedProject = Project.findByIdAndUpdate(id, project, {
    new: true,
    runValidators: true
  })
  return await populateProjectData(updatedProject)
}

const deleteProjectById = async (id: string): Promise<IProject | null> => {
  if (!(await Project.exists({ _id: id }))) return null

  // Children first: if a step fails the project still exists and the request
  // can be retried
  await Feature.deleteMany({ SP_id: id })
  // Testimonials stay valid without a project
  await Testimonial.updateMany({ project_id: id }, { project_id: null })
  await CompressSP.deleteMany({ projects_id: id })
  return await Project.findByIdAndDelete(id)
}

export default {
  getProjectById,
  getAllProjects,
  createProject,
  updateProjectById,
  deleteProjectById
}
