import { NextFunction, Request, Response } from 'express'

import compressSpService from '../services/compressSp.service.js'

const createCompressSP = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await compressSpService.createCompressSP(req)
    res.status(201).json(result as any)
  } catch (error) {
    next(error)
  }
}

const getCompressSPById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await compressSpService.getCompressSPById(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const getAllCompressSPs = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await compressSpService.getAllCompressSPs(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const updateCompressSP = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await compressSpService.updateCompressSP(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const deleteCompressSP = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await compressSpService.deleteCompressSP(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

export default {
  createCompressSP,
  getCompressSPById,
  getAllCompressSPs,
  updateCompressSP,
  deleteCompressSP
}
