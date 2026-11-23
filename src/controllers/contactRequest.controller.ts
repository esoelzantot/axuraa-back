import { NextFunction, Request, Response } from 'express'

import contactRequestService from '../services/contactRequest.service.js'

const createContactRequest = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await contactRequestService.createContactRequest(req)
    res.status(201).json(result as any)
  } catch (error) {
    next(error)
  }
}

const getContactRequestById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await contactRequestService.getContactRequestById(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const getAllContactRequests = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await contactRequestService.getAllContactRequests(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const updateContactRequest = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await contactRequestService.updateContactRequest(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const deleteContactRequest = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await contactRequestService.deleteContactRequest(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

export default {
  createContactRequest,
  getContactRequestById,
  getAllContactRequests,
  updateContactRequest,
  deleteContactRequest
}
