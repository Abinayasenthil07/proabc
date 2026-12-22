import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import { login, logout, me } from '../controllers/authController.js'
import { requireAuth } from '../middleware/authMiddleware.js'

const router = Router()
router.post(
  '/login',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { success: false, message: 'Too many login attempts. Please try again later.' },
  }),
  login,
)
router.post('/logout', requireAuth, logout)
router.get('/me', requireAuth, me)

export default router
