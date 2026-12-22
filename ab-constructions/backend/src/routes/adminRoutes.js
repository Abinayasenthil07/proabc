import { Router } from 'express'
import { requireAuth } from '../middleware/authMiddleware.js'
import {
  dashboard,
  contacts,
  updateContact,
  deleteContact,
  quotes,
  updateQuote,
  deleteQuote,
} from '../controllers/adminController.js'

const router = Router()
router.use(requireAuth)
router.get('/dashboard', dashboard)
router.get('/contacts', contacts)
router.patch('/contacts/:id', updateContact)
router.delete('/contacts/:id', deleteContact)
router.get('/quotes', quotes)
router.patch('/quotes/:id', updateQuote)
router.delete('/quotes/:id', deleteQuote)

export default router
