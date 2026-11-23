import Role from '@models/role.model.js'

import { IRole } from '@interfaces/role.interface.js'
import { findList, ListOptions } from '@utils/listing.js'

const getRoleById = async (id: string): Promise<IRole | null> => {
  return await Role.findById(id)
}

const getAllRoles = async (
  options: ListOptions = { filter: {} }
): Promise<IRole[]> => {
  return await findList(Role, options)
}

const createRole = async (role: Partial<IRole>): Promise<IRole> => {
  const newRole = await Role.create(role)
  return newRole
}

const updateRoleById = async (
  id: string,
  role: Partial<IRole>
): Promise<IRole | null> => {
  const updatedRole = await Role.findByIdAndUpdate(id, role, {
    new: true,
    runValidators: true
  })
  return updatedRole
}

const deleteRoleById = async (id: string): Promise<IRole | null> => {
  const deletedRole = await Role.findByIdAndDelete(id)
  return deletedRole
}

export default {
  getRoleById,
  getAllRoles,
  createRole,
  updateRoleById,
  deleteRoleById
}
