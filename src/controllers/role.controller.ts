import { NextFunction, Request, Response } from 'express'

import roleService from '../services/role.service.js'

const createRole = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await roleService.createRole(req)
    res.status(201).json(result as any)
  } catch (error) {
    next(error)
  }
}

const getRoleById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await roleService.getRoleById(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const getAllRoles = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await roleService.getAllRoles(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const updateRole = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await roleService.updateRole(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const deleteRole = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await roleService.deleteRole(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

export default {
  createRole,
  getRoleById,
  getAllRoles,
  updateRole,
  deleteRole
}
