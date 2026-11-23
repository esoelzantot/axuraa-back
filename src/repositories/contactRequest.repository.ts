import ContactRequest from '@models/contactRequest.model.js'

import { IContactRequest } from '@interfaces/contactRequest.interface.js'
import { findList, ListOptions } from '@utils/listing.js'

const getContactRequestById = async (
  id: string
): Promise<IContactRequest | null> => {
  return await ContactRequest.findById(id)
}

const getAllContactRequests = async (
  options: ListOptions = { filter: {} }
): Promise<IContactRequest[]> => {
  return await findList(ContactRequest, options)
}

const createContactRequest = async (
  contactRequest: Partial<IContactRequest>
): Promise<IContactRequest> => {
  const newContactRequest = await ContactRequest.create(contactRequest)
  return newContactRequest
}

const updateContactRequestById = async (
  id: string,
  contactRequest: Partial<IContactRequest>
): Promise<IContactRequest | null> => {
  const updatedContactRequest = await ContactRequest.findByIdAndUpdate(
    id,
    contactRequest,
    {
      new: true,
      runValidators: true
    }
  )
  return updatedContactRequest
}

const deleteContactRequestById = async (
  id: string
): Promise<IContactRequest | null> => {
  const deletedContactRequest = await ContactRequest.findByIdAndDelete(id)
  return deletedContactRequest
}

export default {
  getContactRequestById,
  getAllContactRequests,
  createContactRequest,
  updateContactRequestById,
  deleteContactRequestById
}
