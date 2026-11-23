import { ContactServicesInterestType } from '@enums/contact.enums.js'
import { Document } from 'mongoose'

export interface IContactRequest extends Document {
  full_name: string
  email?: string
  phone_number?: string
  message?: string
  services_interest: ContactServicesInterestType[]
  createdAt: Date
  updatedAt: Date
}
