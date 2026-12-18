import { useState } from 'react'
import type { FormEvent } from 'react'
import contentJson from '../data/content.json'
import type { ContentData } from '../data/content'
import { Toast } from './Toast'
import type { ToastContent } from './Toast'

interface FormValues {
  name: string
  email: string
  projectType: string
  message: string
}

type FieldName = keyof FormValues
type FormErrors = Partial<Record<FieldName, string>>
type SubmissionStatus = 'idle' | 'submitting'

const emptyValues: FormValues = {
  name: '',
  email: '',
  projectType: '',
  message: '',
}

function validateField(field: FieldName, value: string): string | undefined {
  const trimmed = value.trim()
  if (!trimmed) return 'This field is required.'

  if (field === 'name' && trimmed.length < 2) {
    return 'Enter at least 2 characters.'
  }
  if (field === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return 'Enter a valid email address.'
  }
  if (field === 'message' && trimmed.length < 20) {
    return 'Please include at least 20 characters about the project.'
  }
  return undefined
}

function validateValues(values: FormValues): FormErrors {
  const errors: FormErrors = {}
  const fields = Object.keys(values) as FieldName[]
  fields.forEach((field) => {
    const error = validateField(field, values[field])
    if (error) errors[field] = error
  })
  return errors
}

export function ContactForm() {
  const content = contentJson as ContentData
  const contact = content.contact
  const [values, setValues] = useState<FormValues>(emptyValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [status, setStatus] = useState<SubmissionStatus>('idle')
  const [toast, setToast] = useState<ToastContent | null>(null)

  const updateField = (field: FieldName, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    if (touched[field] || submitted) {
      const error = validateField(field, value)
      setErrors((current) => {
        const next = { ...current }
        if (error) next[field] = error
        else delete next[field]
        return next
      })
    }
    setToast(null)
  }

  const blurField = (field: FieldName) => {
    setTouched((current) => ({ ...current, [field]: true }))
    const error = validateField(field, values[field])
    setErrors((current) => {
      const next = { ...current }
      if (error) next[field] = error
      else delete next[field]
      return next
    })
  }

  const copyEmail = async () => {
    if (!navigator.clipboard?.writeText) {
      setToast({ kind: 'error', message: 'Clipboard access is unavailable. Use the email link instead.' })
      return
    }

    try {
      await navigator.clipboard.writeText(contact.email)
      setToast({ kind: 'success', message: 'Email address copied.' })
    } catch (error) {
      console.error('Could not copy the contact email address.', error)
      setToast({ kind: 'error', message: 'Could not copy the address. Use the email link instead.' })
    }
  }

  const submitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
    const validationErrors = validateValues(values)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      const firstInvalidField = (Object.keys(validationErrors) as FieldName[])[0]
      const fieldIds: Record<FieldName, string> = {
        name: 'contact-name',
        email: 'contact-email',
        projectType: 'contact-project-type',
        message: 'contact-message',
      }
      if (firstInvalidField) {
        document.getElementById(fieldIds[firstInvalidField])?.focus()
      }
      return
    }

    const message = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      `Project type: ${values.projectType}`,
      '',
      values.message.trim(),
    ].join('\n')

    if (!contact.formEndpoint) {
      setToast({
        kind: 'info',
        message: 'Opening your email app. Sending is not confirmed by this page.',
      })
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`Project inquiry: ${values.projectType}`)}&body=${encodeURIComponent(message)}`
      return
    }

    setStatus('submitting')
    setToast(null)
    try {
      const response = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          projectType: values.projectType,
          message: values.message.trim(),
        }),
      })
      if (!response.ok) {
        throw new Error(`Contact endpoint returned HTTP ${response.status}.`)
      }

      setValues(emptyValues)
      setErrors({})
      setTouched({})
      setSubmitted(false)
      setToast({ kind: 'success', message: 'Your message was sent. Thank you.' })
    } catch (error) {
      console.error('Contact form submission failed.', error)
      setToast({
        kind: 'error',
        message: 'Your message could not be sent. Please use the direct email link.',
      })
    } finally {
      setStatus('idle')
    }
  }

  const fieldError = (field: FieldName) =>
    submitted || touched[field] ? errors[field] : undefined

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="section-shell">
        <div className="contact-grid">
          <div className="contact-copy">
            <header className="contact-heading">
              <p className="section-kicker">Start a project</p>
              <h2 id="contact-title">Have footage that needs a sharper story?</h2>
            </header>
            <p>Send the project format, brief, and any footage details to discuss editing requirements and turnaround.</p>

            <form className="contact-form" onSubmit={submitForm} aria-busy={status === 'submitting'} noValidate>
              <fieldset className="contact-form-fields" disabled={status === 'submitting'}>
                <div className="contact-field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    required
                    minLength={2}
                    maxLength={100}
                    value={values.name}
                    aria-invalid={Boolean(fieldError('name'))}
                    aria-describedby={fieldError('name') ? 'contact-name-error' : undefined}
                    onChange={(event) => updateField('name', event.currentTarget.value)}
                    onBlur={() => blurField('name')}
                  />
                  {fieldError('name') ? <span id="contact-name-error" className="field-error">{fieldError('name')}</span> : null}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={254}
                    value={values.email}
                    aria-invalid={Boolean(fieldError('email'))}
                    aria-describedby={fieldError('email') ? 'contact-email-error' : undefined}
                    onChange={(event) => updateField('email', event.currentTarget.value)}
                    onBlur={() => blurField('email')}
                  />
                  {fieldError('email') ? <span id="contact-email-error" className="field-error">{fieldError('email')}</span> : null}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-project-type">Project type</label>
                  <select
                    id="contact-project-type"
                    name="projectType"
                    required
                    value={values.projectType}
                    aria-invalid={Boolean(fieldError('projectType'))}
                    aria-describedby={fieldError('projectType') ? 'contact-project-type-error' : undefined}
                    onChange={(event) => updateField('projectType', event.currentTarget.value)}
                    onBlur={() => blurField('projectType')}
                  >
                    <option value="" disabled>Select a project type</option>
                    <option value="YouTube long-form">YouTube long-form</option>
                    <option value="Short-form">Short-form</option>
                    <option value="Talking-head">Talking-head</option>
                    <option value="Social media">Social media</option>
                  </select>
                  {fieldError('projectType') ? <span id="contact-project-type-error" className="field-error">{fieldError('projectType')}</span> : null}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-message">Project details</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    minLength={20}
                    maxLength={5000}
                    value={values.message}
                    aria-invalid={Boolean(fieldError('message'))}
                    aria-describedby={fieldError('message') ? 'contact-message-error' : undefined}
                    onChange={(event) => updateField('message', event.currentTarget.value)}
                    onBlur={() => blurField('message')}
                  />
                  {fieldError('message') ? <span id="contact-message-error" className="field-error">{fieldError('message')}</span> : null}
                </div>
              </fieldset>
              <button className="contact-form-submit button button--primary" type="submit" disabled={status === 'submitting'}>
                {status === 'submitting'
                  ? 'Sending…'
                  : contact.formEndpoint
                    ? 'Send message'
                    : 'Continue in email app'}
              </button>
              {!contact.formEndpoint ? (
                <p className="contact-form-note">The form opens your email app; this page cannot confirm delivery.</p>
              ) : null}
            </form>

            {toast ? <Toast kind={toast.kind} message={toast.message} onDismiss={() => setToast(null)} /> : null}
          </div>

          <aside className="contact-direct" aria-label="Direct contact information">
            <p className="section-kicker">Direct contact</p>
            <a className="contact-email-link" href={`mailto:${contact.email}`}>{contact.email}</a>
            <button type="button" className="contact-copy-button" onClick={() => void copyEmail()}>
              Copy email
            </button>
            <dl className="contact-details">
              <div>
                <dt>Response</dt>
                <dd>{contact.expectedResponseTime}</dd>
              </div>
              <div>
                <dt>Turnaround</dt>
                <dd>{contact.turnaroundPolicy}</dd>
              </div>
            </dl>
            {contact.calendarUrl ? (
              <a className="contact-calendar-link" href={contact.calendarUrl}>
                Book a conversation
              </a>
            ) : null}
          </aside>
        </div>
      </div>
    </section>
  )
}
