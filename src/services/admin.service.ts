import { AdminRole } from '@enums/admin.enums.js'
import Admin from '@models/admin.model.js'
import adminRepository from '@repositories/admin.repository.js'
import bcrypt from 'bcryptjs'
import { Request } from 'express'
import CreateError from 'http-errors'

import jwtUtil from '@utils/jwt.util.js'
import { getListOptions, getPaginationInfo } from '@utils/listing.js'
import logger from '@utils/logger.js'

// Compared against when the email is unknown, so response time does not reveal
// which emails exist
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', 10)

const assertNotLastSuperAdmin = async (id: string): Promise<void> => {
  const admin = await adminRepository.findAdminById(id)
  if (
    admin?.role === AdminRole.SUPER_ADMIN &&
    (await adminRepository.countByRole(AdminRole.SUPER_ADMIN)) <= 1
  ) {
    throw CreateError(409, 'Cannot remove the last super admin')
  }
}

const login = async (req: Request): Promise<any> => {
  try {
    const { email, password } = req.body

    // Find admin by email (password field is included via select in repository)
    const admin = await adminRepository.findAdminByEmail(email)

    if (!admin) {
      await bcrypt.compare(password, DUMMY_HASH)
      logger.warn('Login failed: unknown email')
      throw CreateError(401, 'Invalid credentials')
    }

    // Compare password
    let isPasswordValid = await bcrypt.compare(password, admin.password)

    // Passwords used to be stored after HTML escaping. Accept that form once
    // and replace it with a hash of the real password.
    if (!isPasswordValid && password.includes('<')) {
      const legacyPassword = password.replace(/</g, '&lt;')
      if (await bcrypt.compare(legacyPassword, admin.password)) {
        isPasswordValid = true
        await adminRepository.updateAdminById(String(admin._id), {
          password: await bcrypt.hash(password, 10)
        })
      }
    }

    if (!isPasswordValid) {
      logger.warn(`Login failed: invalid password for admin: ${admin._id}`)
      throw CreateError(401, 'Invalid credentials')
    }

    // Generate JWT token
    const token = jwtUtil.generateToken({
      adminId: String(admin._id),
      email: admin.email,
      role: admin.role
    })

    logger.info(`Login successful for admin: ${admin._id}`)

    return {
      status: 'success',
      message: 'Login successful',
      data: {
        token,
        admin: {
          id: admin._id,
          name: admin.name,
          email: admin.email,
          role: admin.role
        }
      }
    }
  } catch (error: any) {
    logger.error('Login error:', error)
    throw error
  }
}

const createAdmin = async (req: Request): Promise<any> => {
  try {
    const adminData = req.body

    logger.info('Creating new admin')

    // Hash password
    const hashedPassword = await bcrypt.hash(adminData.password, 10)

    // Create admin with hashed password
    const admin = await adminRepository.createAdmin({
      ...adminData,
      password: hashedPassword
    })

    logger.info(`Admin created successfully: ${admin._id}`)

    return {
      status: 'success',
      message: 'Admin created successfully',
      data: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    }
  } catch (error: any) {
    logger.error('Create admin error:', error)
    throw error
  }
}

const getAdminProfile = async (req: Request): Promise<any> => {
  try {
    const adminId = (req as any).admin.id

    logger.info(`Getting admin profile: ${adminId}`)

    const admin = await adminRepository.findAdminById(adminId)

    if (!admin) {
      logger.warn(`Admin not found: ${adminId}`)
      throw CreateError(404, 'Admin not found')
    }

    logger.info(`Admin profile retrieved successfully: ${adminId}`)

    return {
      status: 'success',
      message: 'Admin profile retrieved successfully',
      data: admin
    }
  } catch (error: any) {
    logger.error('Get admin profile error:', error)
    throw error
  }
}

const getAllAdmins = async (req: Request): Promise<any> => {
  try {
    logger.info('Getting all admins')

    const list = getListOptions(req)
    const admins = await adminRepository.getAllAdmins(list)

    logger.info(`Retrieved ${admins.length} admins`)

    return {
      status: 'success',
      message: 'Admins retrieved successfully',
      data: admins,
      ...(await getPaginationInfo(Admin, list))
    }
  } catch (error: any) {
    logger.error('Get all admins error:', error)
    throw error
  }
}

const updateAdmin = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params
    const updateData = req.body

    logger.info(`Updating admin: ${id}`)

    if (updateData.role && updateData.role !== AdminRole.SUPER_ADMIN) {
      await assertNotLastSuperAdmin(id)
    }

    // If password is being updated, hash it
    if (updateData.password) {
      updateData.password = await bcrypt.hash(updateData.password, 10)
      updateData.passwordChangedAt = new Date()
    }

    const admin = await adminRepository.updateAdminById(id, updateData)

    if (!admin) {
      logger.warn(`Admin not found for update: ${id}`)
      throw CreateError(404, 'Admin not found')
    }

    logger.info(`Admin updated successfully: ${id}`)

    return {
      status: 'success',
      message: 'Admin updated successfully',
      data: admin
    }
  } catch (error: any) {
    logger.error(`Update admin error for ${req.params.id}:`, error)
    throw error
  }
}

const deleteAdmin = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params

    logger.info(`Deleting admin: ${id}`)

    await assertNotLastSuperAdmin(id)
    const admin = await adminRepository.deleteAdminById(id)

    if (!admin) {
      logger.warn(`Admin not found for delete: ${id}`)
      throw CreateError(404, 'Admin not found')
    }

    logger.info(`Admin deleted successfully: ${id}`)

    return {
      status: 'success',
      message: 'Admin deleted successfully',
      data: admin
    }
  } catch (error: any) {
    logger.error(`Delete admin error for ${req.params.id}:`, error)
    throw error
  }
}

export default {
  login,
  createAdmin,
  getAdminProfile,
  getAllAdmins,
  updateAdmin,
  deleteAdmin
}
