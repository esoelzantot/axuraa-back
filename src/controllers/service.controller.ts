import { NextFunction, Request, Response } from 'express'

import serviceService from '../services/service.service.js'

const createService = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await serviceService.createService(req)
    res.status(201).json(result as any)
  } catch (error) {
    next(error)
  }
}

const getServiceById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await serviceService.getServiceById(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const getAllServices = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await serviceService.getAllServices(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const updateService = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await serviceService.updateService(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const deleteService = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await serviceService.deleteService(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const updateServiceIcon = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await serviceService.updateServiceIcon(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

export default {
  createService,
  getServiceById,
  getAllServices,
  updateService,
  deleteService,
  updateServiceIcon
}
