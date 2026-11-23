import { NextFunction, Request, Response } from 'express'

import teamMemberService from '../services/teamMember.service.js'

const createTeamMember = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await teamMemberService.createTeamMember(req)
    res.status(201).json(result as any)
  } catch (error) {
    next(error)
  }
}

const getTeamMemberById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await teamMemberService.getTeamMemberById(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const getAllTeamMembers = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await teamMemberService.getAllTeamMembers(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const updateTeamMember = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await teamMemberService.updateTeamMember(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const deleteTeamMember = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await teamMemberService.deleteTeamMember(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const updateTeamMemberImage = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await teamMemberService.updateTeamMemberImage(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

export default {
  createTeamMember,
  getTeamMemberById,
  getAllTeamMembers,
  updateTeamMember,
  deleteTeamMember,
  updateTeamMemberImage
}
