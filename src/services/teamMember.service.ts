import Project from '@models/project.model.js'
import Role from '@models/role.model.js'
import TeamMember from '@models/teamMember.model.js'
import Technology from '@models/technology.model.js'
import teamMemberRepository from '@repositories/teamMember.repository.js'
import { Request } from 'express'
import CreateError from 'http-errors'

import { ITeamMember } from '@interfaces/teamMember.interface.js'
import { replaceImage } from '@utils/images.js'
import { getListOptions, getPaginationInfo } from '@utils/listing.js'
import logger from '@utils/logger.js'
import { mergeLocalizedUpdate } from '@utils/mergeLocalized.js'
import { hideContactDetails, wantsAllLanguages } from '@utils/publicData.js'
import { ensureReferencesExist } from '@utils/references.js'
import { localizeData } from '@utils/rewriteLocalize.js'
import { ensureNotInUse } from '@utils/usage.js'

const localizeMember = (req: Request, member: ITeamMember): any =>
  wantsAllLanguages(req)
    ? member.toObject()
    : localizeData(member, (req as any).lang)

// Members not shown on the website are visible to admins only
const publicFilter = (req: Request): Record<string, unknown> =>
  (req as any).admin ? {} : { is_displayed_in_website: true }

const createTeamMember = async (req: Request): Promise<any> => {
  try {
    const teamMemberData = req.body

    logger.info('Creating new team member', { lang: (req as any).lang })

    // Validate referenced IDs
    await ensureReferencesExist(Role, teamMemberData.role_id, 'Role not found')
    await ensureReferencesExist(
      Technology,
      teamMemberData.technologies_used,
      'Some technologies not found'
    )

    const teamMember =
      await teamMemberRepository.createTeamMember(teamMemberData)

    logger.info(`Team member created successfully: ${teamMember._id}`)
    return {
      status: 'success',
      message: 'Team member created successfully',
      data: teamMember
    }
  } catch (error: any) {
    logger.error('Create team member error:', error)
    throw error
  }
}

const getTeamMemberById = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params

    logger.info(`Getting team member by ID: ${id}`, {
      lang: (req as any).lang
    })

    const teamMember = await teamMemberRepository.getTeamMemberById(id)
    if (
      !teamMember ||
      (!teamMember.is_displayed_in_website && !(req as any).admin)
    ) {
      logger.warn(`Team member not found: ${id}`)
      throw CreateError(404, 'Team member not found')
    }

    logger.info(`Team member retrieved successfully: ${id}`)
    return {
      status: 'success',
      message: 'Team member retrieved successfully',
      data: hideContactDetails(req, localizeMember(req, teamMember))
    }
  } catch (error: any) {
    logger.error(`Get team member by ID error for ${req.params.id}:`, error)
    throw error
  }
}

const getAllTeamMembers = async (req: Request): Promise<any> => {
  try {
    logger.info('Getting all team members', {
      lang: (req as any).lang
    })

    const list = getListOptions(req, publicFilter(req))
    const teamMembers = await teamMemberRepository.getAllTeamMembers(list)

    logger.info(`Retrieved ${teamMembers.length} team members`)
    return {
      status: 'success',
      message: 'Team members retrieved successfully',
      data: hideContactDetails(
        req,
        teamMembers.map((member) => localizeMember(req, member))
      ),
      ...(await getPaginationInfo(TeamMember, list))
    }
  } catch (error: any) {
    logger.error('Get all team members error:', error)
    throw error
  }
}

const updateTeamMember = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params
    const updateData = req.body

    logger.info(`Updating team member: ${id}`, {
      lang: (req as any).lang
    })

    await ensureReferencesExist(Role, updateData.role_id, 'Role not found')
    await ensureReferencesExist(
      Technology,
      updateData.technologies_used,
      'Some technologies not found'
    )

    const teamMember = await teamMemberRepository.updateTeamMemberById(
      id,
      await mergeLocalizedUpdate(TeamMember, id, updateData)
    )

    if (!teamMember) {
      logger.warn(`Team member not found for update: ${id}`)
      throw CreateError(404, 'Team member not found')
    }

    logger.info(`Team member updated successfully: ${id}`)
    return {
      status: 'success',
      message: 'Team member updated successfully',
      data: teamMember
    }
  } catch (error: any) {
    logger.error(`Update team member error for ${req.params.id}:`, error)
    throw error
  }
}

const deleteTeamMember = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params

    logger.info(`Deleting team member: ${id}`, {
      lang: (req as any).lang
    })

    await ensureNotInUse([
      { model: Project, filter: { team_members: id }, label: 'projects' }
    ])
    const teamMember = await teamMemberRepository.deleteTeamMemberById(id)

    if (!teamMember) {
      logger.warn(`Team member not found for delete: ${id}`)
      throw CreateError(404, 'Team member not found')
    }

    logger.info(`Team member deleted successfully: ${id}`)
    return {
      status: 'success',
      message: 'Team member deleted successfully',
      data: teamMember
    }
  } catch (error: any) {
    logger.error(`Delete team member error for ${req.params.id}:`, error)
    throw error
  }
}

const updateTeamMemberImage = async (req: Request): Promise<any> => {
  const { id } = req.params

  logger.info(`Updating team member image: ${id}`, {
    lang: (req as any).lang
  })

  if (!req.file) {
    throw CreateError(400, 'No image uploaded')
  }

  const teamMember = await replaceImage({
    file: req.file,
    notFoundMessage: 'TeamMember not found',
    findCurrent: () => TeamMember.findById(id).exec(),
    getUrl: (current) => current.image_url,
    save: (url) =>
      teamMemberRepository.updateTeamMemberById(id, { image_url: url })
  })

  logger.info(`Team member image updated successfully: ${id}`)
  return {
    status: 'success',
    message: 'Team member image updated successfully',
    data: teamMember
  }
}

export default {
  createTeamMember,
  getTeamMemberById,
  getAllTeamMembers,
  updateTeamMember,
  deleteTeamMember,
  updateTeamMemberImage
}
