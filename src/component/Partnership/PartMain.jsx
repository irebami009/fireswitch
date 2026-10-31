import { useState } from 'react'
import { useSendEmail } from 'reni-sdk-react'

const isValidEmail = (email) => /^\S+@\S+\.\S+$/.test(email)

const fieldClassName = (hasError = false) =>
  `h-[37px] w-full rounded-[4px] border bg-[#0d1114] px-[10px] text-[11px] text-[#e1e6e9] outline-none transition-colors placeholder:text-[#59646d] focus:border-[#58c6ec] focus:ring-1 focus:ring-[#58c6ec] ${hasError ? 'border-[#e65b61]' : 'border-[#202a31]'
  }`

const escapeHtml = (value) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#039;')

const buildEmailBody = ({ organization, email, objective, infrastructure, requirements }) => {
  const rows = [
    ['Organization', organization],
    ['Email address', email],
    ['System or modernization objective', objective],
    ['Current infrastructure', infrastructure],
    ['Scale and reliability requirements', requirements],
  ].map(([label, value]) => `
    <tr>
      <th align="left" style="padding:8px 12px;border:1px solid #d9dfe3;background:#f4f7f8;font-family:Arial,sans-serif;font-size:13px;vertical-align:top">${escapeHtml(label)}</th>
      <td style="padding:8px 12px;border:1px solid #d9dfe3;font-family:Arial,sans-serif;font-size:13px;line-height:1.5;white-space:pre-wrap">${escapeHtml(value)}</td>
    </tr>`).join('')

  return `
    <h1 style="font-family:Arial,sans-serif;font-size:22px">New FireSwitch partnership request</h1>
    <table cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #d9dfe3">${rows}</table>
  `
}

const getSubmissionErrorMessage = (error) => {
  const status = error?.response?.status
  const apiMessage = error?.response?.data?.message || error?.response?.data?.error

  if (apiMessage) {
    if (apiMessage.toLowerCase().includes('subscription package')) {
      return 'We could not send your request because our email delivery service is not currently available. Please try again later or contact hello@fireswitch.tech directly.'
    }

    return apiMessage
  }

  if (status === 400 || status === 422) {
    return 'Please review the form details and try again.'
  }

  if (status === 401 || status === 403) {
    return 'The email service is not authorized to send this request. Please contact FireSwitch.'
  }

  if (!error?.response) {
    return 'We could not reach the email service. Check your connection and try again.'
  }

  return 'Unable to send your request right now. Please try again shortly.'
}

const PartMain = () => {
  const [form, setForm] = useState({
    organization: '',
    email: '',
    objective: '',
    infrastructure: '',
    requirements: '',
    website: '',
  })
  const [attemptedSubmit, setAttemptedSubmit] = useState(false)
  const [submission, setSubmission] = useState({ status: 'idle', message: '' })
  const { execute: sendEmail } = useSendEmail()

  const validEmail = isValidEmail(form.email)
  const emailHasError = form.email.length > 0 && !validEmail
  const requiredFieldsComplete = ['organization', 'email', 'objective', 'infrastructure', 'requirements']
    .every((field) => form[field].trim().length > 0)

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setAttemptedSubmit(true)

    if (!validEmail || !requiredFieldsComplete) {
      setSubmission({ status: 'error', message: 'Complete all fields and use a valid email address.' })
      return
    }

    if (form.website.trim()) {
      setSubmission({ status: 'success', message: 'Your partnership request has been sent. We will be in touch soon.' })
      return
    }

    setSubmission({ status: 'sending', message: '' })

    try {
      await sendEmail({
        name: `Partnership request - ${form.organization}`,
        to: 'hello@fireswitch.tech',
        subject: `New partnership request — ${form.organization}`,
        body: buildEmailBody(form),
        editor_type: 'html',
        sender_name: 'FireSwitch Website',
      })

      setForm({ organization: '', email: '', objective: '', infrastructure: '', requirements: '', website: '' })
      setSubmission({ status: 'success', message: 'Your partnership request has been sent. We will be in touch soon.' })
    } catch (error) {
      console.error('ReniMail submission failed:', {
        status: error?.response?.status,
        response: error?.response?.data,
      })
      setSubmission({ status: 'error', message: getSubmissionErrorMessage(error) })
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <section className="border-b border-[#1a2228] bg-[#090c0f]" aria-labelledby="project-details-title">
        <div className="min-h-[621px] px-5 py-14 sm:px-[81px] sm:py-[68px]">
          <div className="max-w-[599px]">
            <h2 id="project-details-title" className="max-w-[620px] text-[32px] font-normal leading-[1.08] tracking-[-0.045em] text-[#f0f3f4] sm:text-[38px]">
              Enterprise Engineering / Systems Modernization
            </h2>

            <p className="mt-7 font-mono text-[8px] font-medium uppercase tracking-[0.1em] text-[#65cbed]">
              Step 02 / 03
            </p>

            <div className="mt-6 space-y-3.5">
              <label className="block text-[9px] text-[#8a969e]">
                Organization
                <span className="relative mt-1.5 block">
                  <input
                    name="organization"
                    value={form.organization}
                    onChange={updateField}
                    className={fieldClassName()}
                    autoComplete="organization"
                  />
                  <span className="pointer-events-none absolute right-[11px] top-1/2 -translate-y-1/2 text-[10px] text-[#75d5a6]" aria-hidden="true">
                    ✓
                  </span>
                </span>
              </label>

              <label className="block text-[9px] text-[#8a969e]">
                Email address
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={updateField}
                  placeholder="Enter your email address"
                  className={`mt-1.5 ${fieldClassName(emailHasError)}`}
                  aria-invalid={emailHasError}
                  aria-describedby={emailHasError ? 'corporate-email-help' : undefined}
                  autoComplete="email"
                />
                {emailHasError && (
                  <span id="corporate-email-help" className="mt-1 block text-[8px] text-[#ef6b70]">
                    Enter a valid email address.
                  </span>
                )}
              </label>

              <label className="block text-[9px] text-[#8a969e]">
                System or modernization objective
                <input
                  name="objective"
                  value={form.objective}
                  onChange={updateField}
                  placeholder="Enter system or modernization objective"
                  className={`mt-1.5 ${fieldClassName()}`}
                />
              </label>

              <label className="block text-[9px] text-[#8a969e]">
                Current infrastructure
                <input
                  name="infrastructure"
                  value={form.infrastructure}
                  onChange={updateField}
                  placeholder="Enter current infrastructure"
                  className={`mt-1.5 ${fieldClassName()}`}
                />
              </label>

              <label className="block text-[9px] text-[#8a969e]">
                Scale and reliability requirements
                <input
                  name="requirements"
                  value={form.requirements}
                  onChange={updateField}
                  placeholder="Enter scale and reliability requirements"
                  className={`mt-1.5 ${fieldClassName()}`}
                />
              </label>

              <label className="sr-only" aria-hidden="true">
                Website
                <input
                  name="website"
                  value={form.website}
                  onChange={updateField}
                  tabIndex="-1"
                  autoComplete="off"
                />
              </label>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#1a2228] bg-[#090c0f]" aria-labelledby="review-title">
        <div className="px-5 py-10 sm:px-[74px] sm:py-12">
          <div className="max-w-[600px]">
            <h2 id="review-title" className="text-[32px] font-normal leading-tight tracking-[-0.045em] text-[#f0f3f4] sm:text-[38px]">
              Review and submit
            </h2>

            <p className="mt-7 font-mono text-[8px] font-medium uppercase tracking-[0.1em] text-[#65cbed]">
              Step 03 / 03
            </p>

            <p className="mt-6 text-[9px] text-[#79858d]">Protected by server-side spam controls.</p>

            <button
              type="submit"
              disabled={submission.status === 'sending'}
              className="mt-6 h-[33px] rounded-[4px] bg-[#f0f2f3] px-[14px] text-[10px] font-semibold text-[#11171b] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {submission.status === 'sending' ? 'Sending request...' : 'Submit request'} <span aria-hidden="true">-&gt;</span>
            </button>

            {(attemptedSubmit || submission.status !== 'idle') && (
              <p className={`mt-3 text-[10px] ${submission.status === 'success' ? 'text-[#75d5a6]' : submission.status === 'error' || !validEmail ? 'text-[#ef6b70]' : 'text-[#929da4]'}`} role="status">
                {submission.message || 'Complete the form to submit your request.'}
              </p>
            )}
          </div>
        </div>
      </section>
    </form>
  )
}

export default PartMain
