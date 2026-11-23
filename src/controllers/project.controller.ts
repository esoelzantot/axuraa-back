import { NextFunction, Request, Response } from 'express'

import projectService from '../services/project.service.js'

const createProject = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await projectService.createProject(req)
    res.status(201).json(result as any)
  } catch (error) {
    next(error)
  }
}

const getProjectById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await projectService.getProjectById(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const getAllProjects = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await projectService.getAllProjects(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const updateProject = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await projectService.updateProject(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const deleteProject = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await projectService.deleteProject(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const updateProjectImage =
  (field: 'main_image_url' | 'second_image_url') =>
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await projectService.updateProjectImage(req, field)
      res.status(200).json(result)
    } catch (error) {
      next(error)
    }
  }

export default {
  createProject,
  getProjectById,
  getAllProjects,
  updateProject,
  deleteProject,
  updateProjectImage
}
