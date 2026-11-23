import { NextFunction, Request, Response } from 'express'

import clientService from '../services/client.service.js'

const createClient = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await clientService.createClient(req)
    res.status(201).json(result as any)
  } catch (error) {
    next(error)
  }
}

const getClientById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await clientService.getClientById(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const getAllClients = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await clientService.getAllClients(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const updateClient = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await clientService.updateClient(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const deleteClient = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await clientService.deleteClient(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

const updateClientImage = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await clientService.updateClientImage(req)
    res.status(200).json(result as any)
  } catch (error) {
    next(error)
  }
}

export default {
  createClient,
  getClientById,
  getAllClients,
  updateClient,
  deleteClient,
  updateClientImage
}
