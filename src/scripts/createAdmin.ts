/**
 * Creates the first SUPER_ADMIN. POST /admins requires a SUPER_ADMIN token, so
 * an empty database needs this script.
 *
 * ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD must be set in the environment.
 * Development: npm run admin:create
 * Production:  node dist/scripts/createAdmin.js
 */
import '@config/env.js'

import connectDB from '@config/db.js'
import { AdminRole } from '@enums/admin.enums.js'
import adminRepository from '@repositories/admin.repository.js'
import adminSchemas from '@schemas/admin.schemas.js'
import bcrypt from 'bcryptjs'
import mongoose from 'mongoose'

const run = async (): Promise<void> => {
  const { error, value } = adminSchemas.createAdminSchema.validate({
    name: process.env.ADMIN_NAME,
    email: process.env.ADMIN_EMAIL,
    password: process.env.ADMIN_PASSWORD,
    role: AdminRole.SUPER_ADMIN
  })
  if (error) {
    throw new Error(`Invalid ADMIN_* variables: ${error.message}`)
  }

  await connectDB()

  if (await adminRepository.findAdminByEmail(value.email)) {
    throw new Error('An admin with this email already exists')
  }

  const admin = await adminRepository.createAdmin({
    ...value,
    password: await bcrypt.hash(value.password, 10)
  })
  console.log(`SUPER_ADMIN created: ${admin._id}`)
}

run()
  .catch((error: Error) => {
    console.error(error.message)
    process.exitCode = 1
  })
  .finally(() => mongoose.disconnect())
