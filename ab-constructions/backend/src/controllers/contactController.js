import Contact from '../models/Contact.js'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phonePattern = /^\+?[0-9\s()-]{7,20}$/

export async function createContact(req, res, next) {
  try {
    const { name, email, phone, subject, message } = req.body
    const errors = []

    if (!name?.trim()) errors.push('Name is required.')
    if (!email?.trim()) errors.push('Email is required.')
    else if (!emailPattern.test(email.trim())) errors.push('Email format is invalid.')
    if (!phone?.trim()) errors.push('Phone is required.')
    else if (!phonePattern.test(phone.trim())) errors.push('Phone format is invalid.')
    if (!subject?.trim()) errors.push('Subject is required.')
    if (!message?.trim()) errors.push('Message is required.')

    if (errors.length) {
      return res.status(400).json({ success: false, message: 'Validation failed.', errors })
    }

    const contact = await Contact.create({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      subject: subject.trim(),
      message: message.trim(),
    })

    return res.status(201).json({
      success: true,
      message: 'Contact request submitted successfully.',
      data: { id: contact._id, createdDate: contact.createdDate },
    })
  } catch (error) {
    return next(error)
  }
}
