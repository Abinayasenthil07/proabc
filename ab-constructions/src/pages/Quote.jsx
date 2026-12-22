import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Upload } from 'lucide-react'
import { submitQuote as submitQuoteRequest } from '../services/api'
import './Quote.css'

const heroImage =
  'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=88'

const projectTypes = [
  'Residential Construction',
  'Commercial Construction',
  'Structural Engineering',
  'Renovation and Remodeling',
  'Interior and Exterior Works',
  'Industrial Construction',
  'Foundation and Civil Works',
  'Infrastructure Development',
  'Other',
]

const budgets = [
  'Below ₹10 Lakhs',
  '₹10–25 Lakhs',
  '₹25–50 Lakhs',
  '₹50 Lakhs–₹1 Crore',
  'Above ₹1 Crore',
  'Not Decided',
]

const initialValues = {
  fullName: '',
  email: '',
  phone: '',
  alternatePhone: '',
  projectType: '',
  otherProjectType: '',
  projectLocation: '',
  siteArea: '',
  budget: '',
  startDate: '',
  projectDescription: '',
  additionalRequirements: '',
}

const reveal = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
}

function validate(values) {
  const errors = {}
  if (!values.fullName.trim()) errors.fullName = 'Full name is required.'
  if (!values.email.trim()) {
    errors.email = 'Email address is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (!values.phone.trim()) {
    errors.phone = 'Phone number is required.'
  } else if (!/^\+?[0-9\s()-]{7,20}$/.test(values.phone)) {
    errors.phone = 'Enter a valid phone number.'
  }
  if (values.alternatePhone && !/^\+?[0-9\s()-]{7,20}$/.test(values.alternatePhone)) {
    errors.alternatePhone = 'Enter a valid phone number.'
  }
  if (!values.projectType) errors.projectType = 'Select a project type.'
  if (values.projectType === 'Other' && !values.otherProjectType.trim()) {
    errors.otherProjectType = 'Describe the other project type.'
  }
  if (!values.projectDescription.trim()) {
    errors.projectDescription = 'Project description is required.'
  }
  return errors
}

function Quote() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [document, setDocument] = useState(null)
  const [documentError, setDocumentError] = useState('')
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const submitLock = useRef(false)
  const documentInputRef = useRef(null)

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({
      ...current,
      [name]: undefined,
      ...(name === 'projectType' && value !== 'Other' ? { otherProjectType: undefined } : {}),
    }))
  }

  const handleDocument = (event) => {
    const file = event.target.files?.[0]
    setDocumentError('')
    if (!file) {
      setDocument(null)
      return
    }
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'image/jpeg',
      'image/png',
    ]
    if (!allowedTypes.includes(file.type)) {
      setDocument(null)
      setDocumentError('Upload a PDF, DOC, DOCX, JPG or PNG file.')
      event.target.value = ''
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      setDocument(null)
      setDocumentError('File size must be 10 MB or less.')
      event.target.value = ''
      return
    }
    setDocument(file)
  }

  const submitQuote = async (event) => {
    event.preventDefault()
    if (submitLock.current) return

    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length || documentError) {
      setStatus({ type: 'error', message: 'Please correct the highlighted fields.' })
      return
    }

    submitLock.current = true
    setStatus({ type: 'loading', message: 'Submitting your quotation request…' })

    try {
      const result = await submitQuoteRequest(values)
      setStatus({
        type: 'success',
        message: result.message || 'Your quotation request was submitted successfully.',
      })
      setValues(initialValues)
      setErrors({})
      setDocument(null)
      setDocumentError('')
      if (documentInputRef.current) documentInputRef.current.value = ''
    } catch (error) {
      const backendErrors = error?.errors?.length ? ` ${error.errors.join(' ')}` : ''
      setStatus({
        type: 'error',
        message: `${error instanceof Error ? error.message : 'The quote request could not be submitted.'}${backendErrors}`,
      })
    } finally {
      submitLock.current = false
    }
  }

  return (
    <main className="quote-page">
      <section className="quote-hero" aria-labelledby="quote-title">
        <motion.div
          className="quote-hero__image"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ opacity: { duration: 0.9 }, scale: { duration: 7, ease: 'linear' } }}
          style={{ backgroundImage: `url("${heroImage}")` }}
        />
        <div className="quote-hero__overlay" />
        <div className="site-container quote-hero__content">
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            START YOUR PROJECT WITH US
          </motion.p>
          <motion.h1
            id="quote-title"
            initial={{ opacity: 0, y: 42 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            LET&apos;S BUILD
            <span> YOUR VISION TOGETHER.</span>
          </motion.h1>
          <motion.p
            className="quote-hero__description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.7 }}
          >
            Tell us about your construction requirements. Our team will review your enquiry and get in touch.
          </motion.p>
          <motion.nav className="quote-breadcrumb" aria-label="Breadcrumb" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
            <Link to="/">Home</Link><span>/</span><span>Get a Quote</span>
          </motion.nav>
        </div>
      </section>

      <section className="quote-form-section">
        <motion.div className="site-container quote-form-layout" {...reveal}>
          <aside className="quote-form-intro">
            <p className="quote-eyebrow">Quotation Request</p>
            <h2>TELL US ABOUT YOUR PROJECT.</h2>
            <p>Fields marked <strong>*</strong> are required. Optional fields can be left blank.</p>
          </aside>

          <form className="quote-form" onSubmit={submitQuote} noValidate>
            <fieldset>
              <legend><span>A</span> Customer Information</legend>
              <div className="quote-fields">
                <label>
                  <span>Full Name <b>*</b></span>
                  <input name="fullName" value={values.fullName} onChange={handleChange} placeholder="Enter your full name" />
                  {errors.fullName && <small>{errors.fullName}</small>}
                </label>
                <label>
                  <span>Email Address <b>*</b></span>
                  <input name="email" type="email" value={values.email} onChange={handleChange} placeholder="name@example.com" />
                  {errors.email && <small>{errors.email}</small>}
                </label>
                <label>
                  <span>Phone Number <b>*</b></span>
                  <input name="phone" type="tel" value={values.phone} onChange={handleChange} placeholder="+91 00000 00000" />
                  {errors.phone && <small>{errors.phone}</small>}
                </label>
                <label>
                  <span>Alternate Phone Number <em>Optional</em></span>
                  <input name="alternatePhone" type="tel" value={values.alternatePhone} onChange={handleChange} placeholder="Alternate contact number" />
                  {errors.alternatePhone && <small>{errors.alternatePhone}</small>}
                </label>
              </div>
            </fieldset>

            <fieldset>
              <legend><span>B</span> Project Information</legend>
              <div className="quote-fields">
                <label>
                  <span>Project Type <b>*</b></span>
                  <select name="projectType" value={values.projectType} onChange={handleChange}>
                    <option value="">Select project type</option>
                    {projectTypes.map((type) => <option key={type} value={type}>{type}</option>)}
                  </select>
                  {errors.projectType && <small>{errors.projectType}</small>}
                </label>
                {values.projectType === 'Other' && (
                  <label>
                    <span>Other Project Type <b>*</b></span>
                    <input name="otherProjectType" value={values.otherProjectType} onChange={handleChange} placeholder="Describe your project type" />
                    {errors.otherProjectType && <small>{errors.otherProjectType}</small>}
                  </label>
                )}
                <label>
                  <span>Project Location <em>Optional</em></span>
                  <input name="projectLocation" value={values.projectLocation} onChange={handleChange} placeholder="City, area or site address" />
                </label>
                <label>
                  <span>Site Area <em>Optional</em></span>
                  <input name="siteArea" value={values.siteArea} onChange={handleChange} placeholder="e.g. 2,500 sq ft" />
                </label>
                <label>
                  <span>Estimated Budget <em>Optional</em></span>
                  <select name="budget" value={values.budget} onChange={handleChange}>
                    <option value="">Select budget range</option>
                    {budgets.map((budget) => <option key={budget} value={budget}>{budget}</option>)}
                  </select>
                </label>
                <label>
                  <span>Expected Starting Date <em>Optional</em></span>
                  <input name="startDate" type="date" value={values.startDate} onChange={handleChange} />
                </label>
              </div>
            </fieldset>

            <fieldset>
              <legend><span>C</span> Project Description</legend>
              <div className="quote-fields quote-fields--full">
                <label>
                  <span>Describe Your Project <b>*</b></span>
                  <textarea name="projectDescription" rows="6" value={values.projectDescription} onChange={handleChange} placeholder="Describe scope, requirements and project goals" />
                  {errors.projectDescription && <small>{errors.projectDescription}</small>}
                </label>
                <label>
                  <span>Additional Requirements <em>Optional</em></span>
                  <textarea name="additionalRequirements" rows="5" value={values.additionalRequirements} onChange={handleChange} placeholder="Add drawings, timeline or other relevant details" />
                </label>
                <label className="quote-upload">
                  <span>Project Document <em>Optional</em></span>
                  <div>
                    <Upload size={22} />
                    <p>{document ? document.name : 'Choose PDF, DOC, DOCX, JPG or PNG (max 10 MB)'}</p>
                  </div>
                  <input ref={documentInputRef} type="file" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" onChange={handleDocument} />
                  {documentError && <small>{documentError}</small>}
                </label>
              </div>
            </fieldset>

            <button className="quote-submit" type="submit" disabled={status.type === 'loading'}>
              {status.type === 'loading' ? 'Submitting…' : 'Submit Quotation Request'} <ArrowRight size={18} />
            </button>
            {status.message && (
              <p className={`quote-status quote-status--${status.type}`} role={status.type === 'error' ? 'alert' : 'status'}>
                {status.message}
              </p>
            )}
          </form>
        </motion.div>
      </section>
    </main>
  )
}

export default Quote
