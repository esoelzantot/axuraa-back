import Role from '@models/role.model.js'
import TeamMember from '@models/teamMember.model.js'
import roleRepository from '@repositories/role.repository.js'
import { Request } from 'express'
import CreateError from 'http-errors'

import { getListOptions, getPaginationInfo } from '@utils/listing.js'
import logger from '@utils/logger.js'
import { mergeLocalizedUpdate } from '@utils/mergeLocalized.js'
import { localizeFields } from '@utils/rewriteLocalize.js'
import { ensureNotInUse } from '@utils/usage.js'

const LOCALIZED_FIELDS = ['title', 'description']

const createRole = async (req: Request): Promise<any> => {
  try {
    const roleData = req.body

    logger.info('Creating new role', { lang: (req as any).lang })

    const role = await roleRepository.createRole(roleData)

    logger.info(`Role created successfully: ${role._id}`)
    return {
      status: 'success',
      message: 'Role created successfully',
      data: role
    }
  } catch (error: any) {
    logger.error('Create role error:', error)
    throw error
  }
}

const getRoleById = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params

    logger.info(`Getting role by ID: ${id}`, {
      lang: (req as any).lang
    })

    const role = await roleRepository.getRoleById(id)
    if (!role) {
      logger.warn(`Role not found: ${id}`)
      throw CreateError(404, 'Role not found')
    }

    logger.info(`Role retrieved successfully: ${id}`)
    return {
      status: 'success',
      message: 'Role retrieved successfully',
      data: localizeFields(req, role, LOCALIZED_FIELDS)
    }
  } catch (error: any) {
    logger.error(`Get role by ID error for ${req.params.id}:`, error)
    throw error
  }
}

const getAllRoles = async (req: Request): Promise<any> => {
  try {
    logger.info('Getting all roles', { lang: (req as any).lang })

    const list = getListOptions(req)
    const roles = await roleRepository.getAllRoles(list)

    logger.info(`Retrieved ${roles.length} roles`)
    return {
      status: 'success',
      message: 'Roles retrieved successfully',
      data: roles.map((role) => localizeFields(req, role, LOCALIZED_FIELDS)),
      ...(await getPaginationInfo(Role, list))
    }
  } catch (error: any) {
    logger.error('Get all roles error:', error)
    throw error
  }
}

const updateRole = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params
    const updateData = req.body

    logger.info(`Updating role: ${id}`, { lang: (req as any).lang })

    const role = await roleRepository.updateRoleById(
      id,
      await mergeLocalizedUpdate(Role, id, updateData)
    )

    if (!role) {
      logger.warn(`Role not found for update: ${id}`)
      throw CreateError(404, 'Role not found')
    }

    logger.info(`Role updated successfully: ${id}`)
    return {
      status: 'success',
      message: 'Role updated successfully',
      data: role
    }
  } catch (error: any) {
    logger.error(`Update role error for ${req.params.id}:`, error)
    throw error
  }
}

const deleteRole = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params

    logger.info(`Deleting role: ${id}`, { lang: (req as any).lang })

    await ensureNotInUse([
      { model: TeamMember, filter: { role_id: id }, label: 'team members' }
    ])
    const role = await roleRepository.deleteRoleById(id)

    if (!role) {
      logger.warn(`Role not found for delete: ${id}`)
      throw CreateError(404, 'Role not found')
    }

    logger.info(`Role deleted successfully: ${id}`)
    return {
      status: 'success',
      message: 'Role deleted successfully',
      data: role
    }
  } catch (error: any) {
    logger.error(`Delete role error for ${req.params.id}:`, error)
    throw error
  }
}

export default {
  createRole,
  getRoleById,
  getAllRoles,
  updateRole,
  deleteRole
}
