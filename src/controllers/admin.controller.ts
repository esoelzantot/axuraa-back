import { NextFunction, Request, Response } from 'express'

import adminService from '../services/admin.service.js'

const login = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await adminService.login(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const createAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await adminService.createAdmin(req)
    res.status(201).json(result as any)
  } catch (error) {
    next(error)
  }
}

const getAdminProfile = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await adminService.getAdminProfile(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const getAllAdmins = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await adminService.getAllAdmins(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const updateAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await adminService.updateAdmin(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const deleteAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await adminService.deleteAdmin(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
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
