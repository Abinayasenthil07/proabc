import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import Admin from '../models/Admin.js'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function login(req, res, next) {
  try {
    const { email, password } = req.body
    if (!email?.trim() || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required.' })
    }
    if (!emailPattern.test(email.trim())) {
      return res.status(400).json({ success: false, message: 'Enter a valid email address.' })
    }

    const admin = await Admin.findOne({ email: email.trim().toLowerCase() })
    if (!admin || !(await bcrypt.compare(password, admin.passwordHash))) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' })
    }

    const token = jwt.sign(
      { sub: admin._id.toString(), email: admin.email },
      process.env.JWT_SECRET,
      { expiresIn: '8h' },
    )
    res.cookie('admin_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
      maxAge: 8 * 60 * 60 * 1000,
    })
    return res.json({ success: true, message: 'Login successful.', data: { email: admin.email } })
  } catch (error) {
    return next(error)
  }
}

export function logout(req, res) {
  res.clearCookie('admin_token')
  res.json({ success: true, message: 'Logged out successfully.' })
}

export function me(req, res) {
  res.json({ success: true, data: { email: req.admin.email } })
}
