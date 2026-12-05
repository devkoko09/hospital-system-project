import 'dotenv/config'
import bcrypt from 'bcryptjs'
import mongoose from 'mongoose'
import User from './models/user.model.js'

const admin = {
  name: process.env.ADMIN_NAME,
  email: process.env.ADMIN_EMAIL,
  role: 'platform_admin',
  password: process.env.ADMIN_PASSWORD,
}

if (!admin.password || admin.password.length < 8) {
  console.error('Set ADMIN_PASSWORD in .env (at least 8 characters)')
  process.exit(1)
}

await mongoose.connect(process.env.MONGO_URI)

const exists = await User.findOne({ email: admin.email })
if (exists) {
  console.log('Skipped (already exists):', admin.email)
} else {
  await User.create({ ...admin, password: await bcrypt.hash(admin.password, 10) })
  console.log('Created:', admin.email)
}

await mongoose.disconnect()