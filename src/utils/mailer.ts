import '@config/env.js'

import nodemailer from 'nodemailer'

import { IContactRequest } from '@interfaces/contactRequest.interface.js'
import logger from '@utils/logger.js'

/**
 * Tells the team about a new contact request. Does nothing unless SMTP_HOST,
 * MAIL_FROM and CONTACT_NOTIFY_TO are set. Never throws: the request is already
 * saved, so a mail failure must not fail it.
 */
export const notifyNewContact = async (
  contact: IContactRequest
): Promise<void> => {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS, MAIL_FROM, CONTACT_NOTIFY_TO } =
    process.env
  if (!SMTP_HOST || !MAIL_FROM || !CONTACT_NOTIFY_TO) return

  try {
    const port = Number(process.env.SMTP_PORT) || 587
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      ...(SMTP_USER && { auth: { user: SMTP_USER, pass: SMTP_PASS ?? '' } }),
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000
    })
    await transport.sendMail({
      from: MAIL_FROM,
      to: CONTACT_NOTIFY_TO,
      ...(contact.email && { replyTo: contact.email }),
      subject: 'New contact request',
      text: [
        `Name: ${contact.full_name}`,
        `Email: ${contact.email ?? '-'}`,
        `Phone: ${contact.phone_number ?? '-'}`,
        `Services: ${contact.services_interest.join(', ')}`,
        '',
        contact.message ?? ''
      ].join('\n')
    })
  } catch (error: any) {
    logger.error(`Contact notification failed: ${error?.message}`)
  }
}
