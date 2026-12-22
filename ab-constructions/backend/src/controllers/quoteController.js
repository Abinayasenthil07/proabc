import Quote from '../models/Quote.js'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phonePattern = /^\+?[0-9\s()-]{7,20}$/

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

export async function createQuote(req, res, next) {
  try {
    const {
      customerName,
      fullName,
      name,
      email,
      phone,
      alternatePhone,
      projectType,
      otherProjectType,
      projectLocation,
      siteArea,
      estimatedBudget,
      budget,
      expectedStartDate,
      startDate,
      projectDescription,
      additionalRequirements,
    } = req.body

    const resolvedName = customerName ?? fullName ?? name
    const resolvedBudget = estimatedBudget ?? budget
    const resolvedStartDate = expectedStartDate ?? startDate
    const errors = []

    if (!resolvedName?.trim()) errors.push('Customer name is required.')
    if (!email?.trim()) errors.push('Email is required.')
    else if (!emailPattern.test(email.trim())) errors.push('Email format is invalid.')
    if (!phone?.trim()) errors.push('Phone is required.')
    else if (!phonePattern.test(phone.trim())) errors.push('Phone format is invalid.')
    if (alternatePhone && !phonePattern.test(alternatePhone.trim())) {
      errors.push('Alternate phone format is invalid.')
    }
    if (!projectType) errors.push('Project type is required.')
    else if (!projectTypes.includes(projectType)) errors.push('Project type is invalid.')
    if (projectType === 'Other' && !otherProjectType?.trim()) {
      errors.push('Other project type is required.')
    }
    if (!projectDescription?.trim()) errors.push('Project description is required.')
    if (resolvedStartDate) {
      const date = new Date(resolvedStartDate)
      if (Number.isNaN(date.getTime())) errors.push('Expected start date is invalid.')
    }

    if (errors.length) {
      return res.status(400).json({ success: false, message: 'Validation failed.', errors })
    }

    const quote = await Quote.create({
      customerName: resolvedName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      alternatePhone: alternatePhone?.trim() || '',
      projectType,
      otherProjectType: otherProjectType?.trim() || '',
      projectLocation: projectLocation?.trim() || '',
      siteArea: siteArea?.trim() || '',
      estimatedBudget: resolvedBudget?.trim() || '',
      expectedStartDate: resolvedStartDate ? new Date(resolvedStartDate) : undefined,
      projectDescription: projectDescription.trim(),
      additionalRequirements: additionalRequirements?.trim() || '',
    })

    return res.status(201).json({
      success: true,
      message: 'Quote request submitted successfully.',
      data: { id: quote._id, createdDate: quote.createdDate },
    })
  } catch (error) {
    return next(error)
  }
}
