import ContactRequest from '@models/contactRequest.model.js'
import contactRequestRepository from '@repositories/contactRequest.repository.js'
import { Request } from 'express'
import CreateError from 'http-errors'

import { getListOptions, getPaginationInfo } from '@utils/listing.js'
import logger from '@utils/logger.js'
import { notifyNewContact } from '@utils/mailer.js'

const createContactRequest = async (req: Request): Promise<any> => {
  try {
    const contactRequestData = req.body

    logger.info('Creating new contact request', {
      lang: (req as any).lang
    })

    const contactRequest =
      await contactRequestRepository.createContactRequest(contactRequestData)

    void notifyNewContact(contactRequest)

    logger.info(`Contact request created successfully: ${contactRequest._id}`)
    return {
      status: 'success',
      message: 'Contact request created successfully',
      data: contactRequest
    }
  } catch (error: any) {
    logger.error('Create contact request error:', error)
    throw error
  }
}

const getContactRequestById = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params

    logger.info(`Getting contact request by ID: ${id}`, {
      lang: (req as any).lang
    })

    const contactRequest =
      await contactRequestRepository.getContactRequestById(id)
    if (!contactRequest) {
      logger.warn(`Contact request not found: ${id}`)
      throw CreateError(404, 'Contact request not found')
    }

    logger.info(`Contact request retrieved successfully: ${id}`)
    return {
      status: 'success',
      message: 'Contact request retrieved successfully',
      data: contactRequest
    }
  } catch (error: any) {
    logger.error(`Get contact request by ID error for ${req.params.id}:`, error)
    throw error
  }
}

const getAllContactRequests = async (req: Request): Promise<any> => {
  try {
    logger.info('Getting all contact requests', {
      lang: (req as any).lang
    })

    const list = getListOptions(req)
    const contactRequests =
      await contactRequestRepository.getAllContactRequests(list)

    logger.info(`Retrieved ${contactRequests.length} contact requests`)
    return {
      status: 'success',
      message: 'Contact requests retrieved successfully',
      data: contactRequests,
      ...(await getPaginationInfo(ContactRequest, list))
    }
  } catch (error: any) {
    logger.error('Get all contact requests error:', error)
    throw error
  }
}

const updateContactRequest = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params
    const updateData = req.body

    logger.info(`Updating contact request: ${id}`, {
      lang: (req as any).lang
    })

    const contactRequest =
      await contactRequestRepository.updateContactRequestById(id, updateData)

    if (!contactRequest) {
      logger.warn(`Contact request not found for update: ${id}`)
      throw CreateError(404, 'Contact request not found')
    }

    logger.info(`Contact request updated successfully: ${id}`)
    return {
      status: 'success',
      message: 'Contact request updated successfully',
      data: contactRequest
    }
  } catch (error: any) {
    logger.error(`Update contact request error for ${req.params.id}:`, error)
    throw error
  }
}

const deleteContactRequest = async (req: Request): Promise<any> => {
  try {
    const { id } = req.params

    logger.info(`Deleting contact request: ${id}`, {
      lang: (req as any).lang
    })

    const contactRequest =
      await contactRequestRepository.deleteContactRequestById(id)

    if (!contactRequest) {
      logger.warn(`Contact request not found for delete: ${id}`)
      throw CreateError(404, 'Contact request not found')
    }

    logger.info(`Contact request deleted successfully: ${id}`)
    return {
      status: 'success',
      message: 'Contact request deleted successfully',
      data: contactRequest
    }
  } catch (error: any) {
    logger.error(`Delete contact request error for ${req.params.id}:`, error)
    throw error
  }
}

export default {
  createContactRequest,
  getContactRequestById,
  getAllContactRequests,
  updateContactRequest,
  deleteContactRequest
}
