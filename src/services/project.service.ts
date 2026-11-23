import Client from '@models/client.model.js'
import Project from '@models/project.model.js'
import TeamMember from '@models/teamMember.model.js'
import projectRepository from '@repositories/project.repository.js'
import { Request } from 'express'
import CreateError from 'http-errors'

import { replaceImage } from '@utils/images.js'
import { getListOptions, getPaginationInfo } from '@utils/listing.js'
import logger from '@utils/logger.js'
import { mergeLocalizedUpdate } from '@utils/mergeLocalized.js'
import { hideContactDetails, wantsAllLanguages } from '@utils/publicData.js'
import { ensureReferencesExist } from '@utils/references.js'
import { localizeData } from '@utils/rewriteLocalize.js'

const assertReferencesExist = async (data: any): Promise<void> => {
  await ensureReferencesExist(Client, data.client_id, 'Client not found')
  await ensureReferencesExist(
    TeamMember,
    data.team_members,
    'Team members not found'
  )
}

const assertValidDates = (start?: Date | null, end?: Date | null): void => {
  if (start && end && end < start) {
    throw CreateError(400, 'end_work must not be before start_work')
  }
}

const createProject = async (req: Request): Promise<any> => {
  try {
    const projectData = req.body

    logger.info('Creating new project', { lang: (req as any).lang })
    await assertReferencesExist(projectData)
    assertValidDates(projectData.start_work, projectData.end_work)

    const project = await projectRepository.createProject(projectData)

    // const features= await Feature.create({
    //   SP_id: project._id,
    //   SP_type: FeatureSP.PROJECT,
    //   title: projectData.title,
    //   description: projectData.description,
    //   icon: projectData.icon,
    // })
    logger.info(`Project created successfully: ${project._id}`)
    return {
      status: 'success',
      message: 'Project created successfully',
      data: { ...project.toObject(), features: [] }
    }
  } catch (error: any) {
    logger.error('Create project error:', error)
    throw error
  }
}

const getProjectById = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params
    const lang = (req as any).lang
    logger.info(`Getting project by ID: ${id}`, {
      lang
    })

    const project = await projectRepository.getProjectById(id)
    if (!project) {
      logger.warn(`Project not found: ${id}`)
      throw CreateError(404, 'Project not found')
    }
    const localizedProject = wantsAllLanguages(req)
      ? project.toObject()
      : localizeData(project.toObject(), lang)

    logger.info(`Project retrieved successfully: ${id}`)
    return {
      status: 'success',
      message: 'Project retrieved successfully',
      data: hideContactDetails(req, localizedProject)
    }
  } catch (error: any) {
    logger.error(`Get project by ID error for ${req.params.id}:`, error)
    throw error
  }
}

const getAllProjects = async (req: Request): Promise<any> => {
  try {
    logger.info('Getting all projects', { lang: (req as any).lang })
    const lang = (req as any).lang
    const list = getListOptions(req)
    const projects = await projectRepository.getAllProjects(list)
    const plainProjects = projects.map((p) => p.toObject())
    const localizedProjects = wantsAllLanguages(req)
      ? plainProjects
      : localizeData(plainProjects, lang)
    logger.info(`Retrieved ${projects.length} projects`)
    return {
      status: 'success',
      message: 'Projects retrieved successfully',
      data: hideContactDetails(req, localizedProjects),
      ...(await getPaginationInfo(Project, list))
    }
  } catch (error: any) {
    logger.error('Get all projects error:', error)
    throw error
  }
}

const updateProject = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params
    const updateData = req.body

    logger.info(`Updating project: ${id}`, { lang: (req as any).lang })

    await assertReferencesExist(updateData)
    if (updateData.start_work || updateData.end_work) {
      const current = await Project.findById(id).select('start_work end_work')
      assertValidDates(
        updateData.start_work ?? current?.start_work,
        updateData.end_work !== undefined
          ? updateData.end_work
          : current?.end_work
      )
    }

    const project = await projectRepository.updateProjectById(
      id,
      await mergeLocalizedUpdate(Project, id, updateData)
    )

    if (!project) {
      logger.warn(`Project not found for update: ${id}`)
      throw CreateError(404, 'Project not found')
    }

    logger.info(`Project updated successfully: ${id}`)
    return {
      status: 'success',
      message: 'Project updated successfully',
      data: project
    }
  } catch (error: any) {
    logger.error(`Update project error for ${req.params.id}:`, error)
    throw error
  }
}

const deleteProject = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params

    logger.info(`Deleting project: ${id}`, { lang: (req as any).lang })

    const project = await projectRepository.deleteProjectById(id)

    if (!project) {
      logger.warn(`Project not found for delete: ${id}`)
      throw CreateError(404, 'Project not found')
    }

    logger.info(`Project deleted successfully: ${id}`)
    return {
      status: 'success',
      message: 'Project deleted successfully',
      data: project
    }
  } catch (error: any) {
    logger.error(`Delete project error for ${req.params.id}:`, error)
    throw error
  }
}

const updateProjectImage = async (
  req: Request,
  field: 'main_image_url' | 'second_image_url'
): Promise<any> => {
  const { id } = req.params

  logger.info(`Updating project ${field}: ${id}`, {
    lang: (req as any).lang
  })

  if (!req.file) {
    throw CreateError(400, 'No image uploaded')
  }

  const project = await replaceImage({
    file: req.file,
    notFoundMessage: 'Project not found',
    findCurrent: () => Project.findById(id).exec(),
    getUrl: (current) => current[field],
    save: (url) => projectRepository.updateProjectById(id, { [field]: url })
  })

  logger.info(`Project ${field} updated successfully: ${id}`)

  return {
    status: 'success',
    message: 'Project image updated successfully',
    data: project
  }
}

export default {
  createProject,
  getProjectById,
  getAllProjects,
  updateProject,
  deleteProject,
  updateProjectImage
}
