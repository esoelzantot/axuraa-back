import { NextFunction, Request, Response } from 'express'

import featureService from '../services/feature.service.js'

const createFeature = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await featureService.createFeature(req)
    res.status(201).json(result as any)
  } catch (error) {
    next(error)
  }
}

const getFeatureById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await featureService.getFeatureById(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const getAllFeatures = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await featureService.getAllFeatures(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const updateFeature = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await featureService.updateFeature(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const deleteFeature = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await featureService.deleteFeature(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const updateFeatureIcon = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await featureService.updateFeatureIcon(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

export default {
  createFeature,
  getFeatureById,
  getAllFeatures,
  updateFeature,
  deleteFeature,
  updateFeatureIcon
}
