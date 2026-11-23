import { AdminRoleType } from '@enums/admin.enums.js'
import Admin from '@models/admin.model.js'

import { IAdmin } from '@interfaces/admin.interface.js'
import { findList, ListOptions } from '@utils/listing.js'

const createAdmin = async (adminData: Partial<IAdmin>): Promise<IAdmin> => {
  const newAdmin = await Admin.create(adminData)
  return newAdmin
}

const findAdminByEmail = async (email: string): Promise<IAdmin | null> => {
  // Need to explicitly select password for login verification
  return (await Admin.findOne({ email }).select('+password')) as IAdmin | null
}

const findAdminForAuth = async (id: string): Promise<IAdmin | null> => {
  return (await Admin.findById(id).select(
    '+passwordChangedAt'
  )) as IAdmin | null
}

const findAdminById = async (id: string): Promise<IAdmin | null> => {
  return await Admin.findById(id)
}

const getAllAdmins = async (
  options: ListOptions = { filter: {} }
): Promise<IAdmin[]> => {
  return await findList(Admin, options)
}

const countByRole = async (role: AdminRoleType): Promise<number> => {
  return await Admin.countDocuments({ role })
}

const updateAdminById = async (
  id: string,
  adminData: Partial<IAdmin>
): Promise<IAdmin | null> => {
  return await Admin.findByIdAndUpdate(id, adminData, {
    new: true,
    runValidators: true
  })
}

const deleteAdminById = async (id: string): Promise<IAdmin | null> => {
  return await Admin.findByIdAndDelete(id)
}

export default {
  createAdmin,
  findAdminByEmail,
  findAdminById,
  findAdminForAuth,
  getAllAdmins,
  countByRole,
  updateAdminById,
  deleteAdminById
}
