import { NextFunction, Request, Response } from 'express'

import technologyService from '../services/technology.service.js'

const createTechnology = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await technologyService.createTechnology(req)
    res.status(201).json(result as any)
  } catch (error) {
    next(error)
  }
}

const getTechnologyById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await technologyService.getTechnologyById(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const getAllTechnologies = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await technologyService.getAllTechnologies(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const updateTechnology = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await technologyService.updateTechnology(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const deleteTechnology = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await technologyService.deleteTechnology(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

export default {
  createTechnology,
  getTechnologyById,
  getAllTechnologies,
  updateTechnology,
  deleteTechnology
}
