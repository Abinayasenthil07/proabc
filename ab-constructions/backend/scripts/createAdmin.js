import 'dotenv/config'
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import Admin from '../src/models/Admin.js'

async function createAdmin() {
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is required.')
  if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) {
    throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env before running this script.')
  }
  if (process.env.ADMIN_PASSWORD.length < 12) {
    throw new Error('ADMIN_PASSWORD must be at least 12 characters.')
  }

  await mongoose.connect(process.env.MONGO_URI)
  const email = process.env.ADMIN_EMAIL.trim().toLowerCase()
  const existing = await Admin.findOne({ email })
  if (existing) {
    console.log('An admin account already exists for this email.')
  } else {
    const passwordHash = await bcrypt.hash(process.env.ADMIN_PASSWORD, 12)
    await Admin.create({ email, passwordHash })
    console.log('Admin account created.')
  }
  await mongoose.disconnect()
}

createAdmin().catch((error) => {
  console.error(error.message)
  process.exit(1)
})
