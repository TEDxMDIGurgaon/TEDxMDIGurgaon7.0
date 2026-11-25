import emailjs from '@emailjs/browser'
import site from './site'

// The EmailJS template prints from_name, to_name, reply_to and message.
export function sendContact(params) {
  const { publicKey, serviceId, templateId } = site.emailjs
  if (!templateId) {
    return Promise.reject(new Error('The contact form is not connected to an EmailJS template yet.'))
  }
  return emailjs.send(serviceId || 'primary_service', templateId, params, { publicKey })
}
