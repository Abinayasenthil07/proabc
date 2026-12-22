import Contact from '../models/Contact.js'
import Quote from '../models/Quote.js'

function pagination(query, total, limit, page) {
  return { page, limit, total, pages: Math.ceil(total / limit) }
}

export async function dashboard(req, res, next) {
  try {
    const [contacts, quotes, unread, newQuotes] = await Promise.all([
      Contact.countDocuments(),
      Quote.countDocuments(),
      Contact.countDocuments({ isRead: false }),
      Quote.countDocuments({ status: 'New' }),
    ])
    const recentContacts = await Contact.find().sort({ createdDate: -1 }).limit(5).lean()
    const recentQuotes = await Quote.find().sort({ createdDate: -1 }).limit(5).lean()
    res.json({
      success: true,
      data: {
        totals: { contacts, quotes, unread, newQuotes },
        recentContacts,
        recentQuotes,
      },
    })
  } catch (error) {
    next(error)
  }
}

export async function contacts(req, res, next) {
  try {
    const page = Math.max(1, Number(req.query.page) || 1)
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10))
    const search = (req.query.search || '').trim()
    const filter = {}
    if (search) filter.$or = [{ name: new RegExp(search, 'i') }, { email: new RegExp(search, 'i') }]
    if (req.query.read === 'read') filter.isRead = true
    if (req.query.read === 'unread') filter.isRead = false
    const [items, total] = await Promise.all([
      Contact.find(filter).sort({ createdDate: -1 }).skip((page - 1) * limit).limit(limit).lean(),
      Contact.countDocuments(filter),
    ])
    res.json({ success: true, data: items, pagination: pagination(req.query, total, limit, page) })
  } catch (error) {
    next(error)
  }
}

export async function updateContact(req, res, next) {
  try {
    if (typeof req.body.isRead !== 'boolean') {
      return res.status(400).json({ success: false, message: 'isRead must be a boolean.' })
    }
    const item = await Contact.findByIdAndUpdate(req.params.id, { isRead: req.body.isRead }, { new: true })
    if (!item) return res.status(404).json({ success: false, message: 'Contact message not found.' })
    res.json({ success: true, data: item })
  } catch (error) {
    next(error)
  }
}

export async function deleteContact(req, res, next) {
  try {
    const item = await Contact.findByIdAndDelete(req.params.id)
    if (!item) return res.status(404).json({ success: false, message: 'Contact message not found.' })
    res.json({ success: true, message: 'Contact message deleted.' })
  } catch (error) {
    next(error)
  }
}

export async function quotes(req, res, next) {
  try {
    const page = Math.max(1, Number(req.query.page) || 1)
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10))
    const search = (req.query.search || '').trim()
    const filter = {}
    if (search) filter.$or = [{ customerName: new RegExp(search, 'i') }, { email: new RegExp(search, 'i') }]
    if (req.query.projectType) filter.projectType = req.query.projectType
    const [items, total] = await Promise.all([
      Quote.find(filter).sort({ createdDate: -1 }).skip((page - 1) * limit).limit(limit).lean(),
      Quote.countDocuments(filter),
    ])
    res.json({ success: true, data: items, pagination: pagination(req.query, total, limit, page) })
  } catch (error) {
    next(error)
  }
}

export async function updateQuote(req, res, next) {
  try {
    if (!['New', 'In Progress', 'Completed'].includes(req.body.status)) {
      return res.status(400).json({ success: false, message: 'Invalid quote status.' })
    }
    const item = await Quote.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true })
    if (!item) return res.status(404).json({ success: false, message: 'Quote request not found.' })
    res.json({ success: true, data: item })
  } catch (error) {
    next(error)
  }
}

export async function deleteQuote(req, res, next) {
  try {
    const item = await Quote.findByIdAndDelete(req.params.id)
    if (!item) return res.status(404).json({ success: false, message: 'Quote request not found.' })
    res.json({ success: true, message: 'Quote request deleted.' })
  } catch (error) {
    next(error)
  }
}
