import { createContext, useContext, useEffect, useId, useRef, useState } from 'react'
import contact from '../../content/contact.json'
import waitlist from '../../content/waitlist.json'
import { sendContact } from '../../lib/email'
import Icon from './Icon'
import './ContactForm.css'

const FormContext = createContext(null)

export const useContactForm = () => useContext(FormContext)

const copy = {
  waitlist: {
    title: 'Join the waitlist',
    text: waitlist.text,
    messageLabel: 'Note',
    messageRequired: false,
  },
  enquiry: {
    title: contact.cta,
    text: contact.text,
    messageLabel: 'How would you like to be involved?',
    messageRequired: true,
  },
}

export function ContactFormProvider({ children }) {
  const [intent, setIntent] = useState(null)

  return (
    <FormContext.Provider value={{ open: setIntent }}>
      {children}
      <ContactDialog intent={intent} onClose={() => setIntent(null)} />
    </FormContext.Provider>
  )
}

function ContactDialog({ intent, onClose }) {
  const ref = useRef(null)
  const titleId = useId()
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const [shown, setShown] = useState(intent)

  if (intent !== shown) {
    setShown(intent)
    setStatus('idle')
    setError('')
  }

  useEffect(() => {
    const dialog = ref.current
    if (intent && !dialog.open) dialog.showModal()
    if (!intent && dialog.open) dialog.close()
  }, [intent])

  const details = intent ? copy[intent] : null

  const onSubmit = async (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const email = String(data.get('email'))
    setStatus('sending')
    setError('')
    try {
      const organisation = String(data.get('organisation') || 'Not given')
      const note = String(data.get('message') || 'Not given')
      await sendContact({
        from_name: String(data.get('name')),
        to_name: 'TEDxMDIGurgaon team',
        reply_to: email,
        message: `${details.title}\nOrganisation: ${organisation}\n\n${note}`,
      })
      setStatus('sent')
    } catch (err) {
      setStatus('idle')
      setError(err?.text || err?.message || 'Something went wrong. Please try again.')
    }
  }

  return (
    <dialog
      ref={ref}
      className="contact-form"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => event.target === ref.current && onClose()}
    >
      <button type="button" className="icon-btn contact-form__close" onClick={onClose} aria-label="Close">
        <Icon name="close" />
      </button>
      {details && status === 'sent' ? (
        <>
          <h2 id={titleId}>Sent.</h2>
          <p>Thank you. We will write back to you at the email you gave.</p>
          <button type="button" className="btn btn--primary" onClick={onClose}>
            Close
          </button>
        </>
      ) : details ? (
        <>
          <h2 id={titleId}>{details.title}</h2>
          <p>{details.text}</p>
          <form onSubmit={onSubmit}>
            <label>
              Name
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label>
              Email
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              Organisation / college
              <input name="organisation" type="text" autoComplete="organization" />
            </label>
            <label>
              {details.messageLabel}
              <textarea name="message" required={details.messageRequired} />
            </label>
            {error && <p className="contact-form__error" role="alert">{error}</p>}
            <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send'}
            </button>
          </form>
        </>
      ) : null}
    </dialog>
  )
}
