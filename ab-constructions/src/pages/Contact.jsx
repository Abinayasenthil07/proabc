import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Building2,
  ChevronDown,
  Clock3,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'
import { submitContact } from '../services/api'
import './Contact.css'

const heroImage =
  'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=88'

const faqs = [
  {
    question: 'What construction services do you provide?',
    answer:
      'AB CONSTRUCTIONS can discuss residential, commercial, structural engineering and renovation or development requirements. Final service availability should be confirmed directly with the team.',
  },
  {
    question: 'How can I discuss my construction project?',
    answer:
      'Use the contact form on this page or, once supplied by the company, the listed phone, email or address details.',
  },
  {
    question: 'Can I request a project quotation?',
    answer:
      'Yes. You can use the Get a Quote route or include your project requirements in a message through the contact form.',
  },
  {
    question: 'How can I contact your engineering team?',
    answer:
      'You can use the contact form and describe the engineering support you require. Direct engineering contact details should be added when provided.',
  },
]

const reveal = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.22 },
  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
}

const initialValues = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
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
  if (!values.subject.trim()) errors.subject = 'Subject is required.'
  if (!values.message.trim()) errors.message = 'Message is required.'
  return errors
}

function Contact() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const [openFaq, setOpenFaq] = useState(0)
  const submitLock = useRef(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const submitForm = async (event) => {
    event.preventDefault()
    if (submitLock.current) return
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      setStatus({ type: 'error', message: 'Please correct the highlighted fields.' })
      return
    }

    submitLock.current = true
    setStatus({ type: 'loading', message: 'Submitting your message…' })
    try {
      const result = await submitContact({
        name: values.fullName,
        email: values.email,
        phone: values.phone,
        subject: values.subject,
        message: values.message,
      })
      setStatus({
        type: 'success',
        message: result.message || 'Your message was submitted successfully.',
      })
      setValues(initialValues)
      setErrors({})
    } catch (error) {
      const backendErrors = error?.errors?.length ? ` ${error.errors.join(' ')}` : ''
      setStatus({
        type: 'error',
        message: `${error instanceof Error ? error.message : 'The message could not be submitted.'}${backendErrors}`,
      })
    } finally {
      submitLock.current = false
    }
  }

  return (
    <main className="contact-page">
      <section className="contact-hero" aria-labelledby="contact-title">
        <motion.div
          className="contact-hero__image"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ opacity: { duration: 0.9 }, scale: { duration: 7, ease: 'linear' } }}
          style={{ backgroundImage: `url("${heroImage}")` }}
        />
        <div className="contact-hero__overlay" />
        <div className="site-container contact-hero__content">
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            GET IN TOUCH
          </motion.p>
          <motion.h1
            id="contact-title"
            initial={{ opacity: 0, y: 42 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            LET&apos;S BUILD
            <span> SOMETHING TOGETHER.</span>
          </motion.h1>
          <motion.p
            className="contact-hero__description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.7 }}
          >
            Have a construction project in mind? We would love to hear about your requirements.
          </motion.p>
          <motion.nav className="contact-breadcrumb" aria-label="Breadcrumb" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
            <Link to="/">Home</Link><span>/</span><span>Contact</span>
          </motion.nav>
        </div>
      </section>

      <section className="contact-main">
        <div className="site-container contact-main__grid">
          <motion.aside className="contact-details" {...reveal}>
            <p className="contact-eyebrow">Contact Us</p>
            <h2>CONTACT AB CONSTRUCTIONS</h2>
            <div className="contact-details__items">
              <div><Building2 /><p><span>Company Name</span>AB CONSTRUCTIONS</p></div>
              <div><Phone /><p><span>Phone</span>[COMPANY PHONE NUMBER]</p></div>
              <div><Mail /><p><span>Email</span>[COMPANY EMAIL]</p></div>
              <div><MapPin /><p><span>Address</span>[COMPANY ADDRESS]</p></div>
              <div><Clock3 /><p><span>Working Hours</span>[WORKING HOURS]</p></div>
            </div>
          </motion.aside>

          <motion.div className="contact-form-wrap" {...reveal}>
            <form className="contact-form" onSubmit={submitForm} noValidate>
              <div className="contact-form__heading">
                <p>Project Enquiry</p>
                <h3>Send a message</h3>
              </div>
              <div className="contact-form__grid">
                {[
                  ['fullName', 'Full Name', 'text'],
                  ['email', 'Email Address', 'email'],
                  ['phone', 'Phone Number', 'tel'],
                  ['subject', 'Subject', 'text'],
                ].map(([name, label, type]) => (
                  <label key={name}>
                    <span>{label}</span>
                    <input
                      name={name}
                      type={type}
                      value={values[name]}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors[name])}
                    />
                    {errors[name] && <small>{errors[name]}</small>}
                  </label>
                ))}
                <label className="contact-form__message">
                  <span>Message</span>
                  <textarea name="message" rows="5" value={values.message} onChange={handleChange} aria-invalid={Boolean(errors.message)} />
                  {errors.message && <small>{errors.message}</small>}
                </label>
              </div>
              <button type="submit" disabled={status.type === 'loading'}>
                {status.type === 'loading' ? 'Submitting…' : 'Submit Message'} <ArrowRight size={18} />
              </button>
              {status.message && (
                <p className={`form-status form-status--${status.type}`} role={status.type === 'error' ? 'alert' : 'status'}>
                  {status.message}
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </section>

      <section className="location-section">
        <div className="site-container">
          <motion.div className="location-heading" {...reveal}>
            <p className="contact-eyebrow">Location</p>
            <h2>FIND AB CONSTRUCTIONS</h2>
          </motion.div>
          <div className="location-placeholder">
            <MapPin size={42} strokeWidth={1.2} />
            <p>Map location will be shown after a company address is provided.</p>
          </div>
        </div>
      </section>

      <section className="faq-section">
        <div className="site-container faq-grid">
          <motion.div {...reveal}>
            <p className="contact-eyebrow">Frequently Asked</p>
            <h2>COMMON QUESTIONS</h2>
          </motion.div>
          <motion.div
            className="faq-list"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
          >
            {faqs.map((faq, index) => {
              const open = openFaq === index
              return (
                <motion.article
                  key={faq.question}
                  variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
                >
                  <button type="button" onClick={() => setOpenFaq(open ? -1 : index)} aria-expanded={open}>
                    <span>{faq.question}</span>
                    <ChevronDown className={open ? 'is-open' : ''} size={22} />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        className="faq-answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p>{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              )
            })}
          </motion.div>
        </div>
      </section>

      <section className="contact-cta">
        <motion.div className="contact-cta__inner" {...reveal}>
          <p className="contact-eyebrow">Start your project</p>
          <h2>HAVE SOMETHING IN MIND?</h2>
          <p>Share your requirements and start a conversation with AB CONSTRUCTIONS.</p>
          <Link to="/quote">GET A QUOTE <ArrowRight size={18} /></Link>
        </motion.div>
      </section>
    </main>
  )
}

export default Contact
