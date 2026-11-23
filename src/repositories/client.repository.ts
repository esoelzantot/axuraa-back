import Client from '@models/client.model.js'

import { IClient } from '@interfaces/client.interface.js'
import { clearEmail } from '@utils/clearEmail.js'
import { findList, ListOptions } from '@utils/listing.js'

const populateClientData = <T>(query: any): Promise<T> => {
  return query
    .populate({
      path: 'projects',
      select: 'title main_image_url status'
    })
    .populate({
      path: 'testimonials',
      select: 'message rating'
    })
}

const getClientById = async (id: string): Promise<IClient | null> => {
  return await populateClientData(Client.findById(id))
}

const getAllClients = async (
  options: ListOptions = { filter: {} }
): Promise<IClient[]> => {
  return await populateClientData(findList(Client, options))
}

const createClient = async (client: Partial<IClient>): Promise<IClient> => {
  const newClient = await Client.create(client)
  return newClient
}

const updateClientById = async (
  id: string,
  client: Partial<IClient>
): Promise<IClient | null> => {
  const updatedClient = Client.findByIdAndUpdate(id, clearEmail(client), {
    new: true,
    runValidators: true
  })
  return await populateClientData(updatedClient)
}

const deleteClientById = async (id: string): Promise<IClient | null> => {
  const deletedClient = await Client.findByIdAndDelete(id)
  return deletedClient
}

export default {
  getClientById,
  getAllClients,
  createClient,
  updateClientById,
  deleteClientById
}
