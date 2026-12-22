import 'dotenv/config'
import app from './app.js'
import { connectDatabase } from './config/db.js'

const port = process.env.PORT || 5000

async function startServer() {
  try {
    if (!process.env.JWT_SECRET || process.env.JWT_SECRET.includes('replace-with')) {
      throw new Error('Set a strong JWT_SECRET in backend/.env before starting.')
    }
    await connectDatabase()
    app.listen(port, () => {
      console.log(`Backend server running on http://localhost:${port}`)
    })
  } catch (error) {
    console.error('Server startup stopped:', error.message)
    process.exit(1)
  }
}

startServer()
