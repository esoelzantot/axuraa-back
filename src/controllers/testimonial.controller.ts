import { NextFunction, Request, Response } from 'express'

import testimonialService from '../services/testimonial.service.js'

const createTestimonial = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await testimonialService.createTestimonial(req)
    res.status(201).json(result as any)
  } catch (error) {
    next(error)
  }
}

const getTestimonialById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await testimonialService.getTestimonialById(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const getAllTestimonials = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await testimonialService.getAllTestimonials(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const updateTestimonial = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await testimonialService.updateTestimonial(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const deleteTestimonial = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await testimonialService.deleteTestimonial(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

export default {
  createTestimonial,
  getTestimonialById,
  getAllTestimonials,
  updateTestimonial,
  deleteTestimonial
}
