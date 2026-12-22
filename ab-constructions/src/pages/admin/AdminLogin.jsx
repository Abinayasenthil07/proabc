import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff, LockKeyhole } from 'lucide-react'
import { adminLogin } from '../../services/api'
import './Admin.css'

function AdminLogin() {
  const navigate = useNavigate()
  const [values, setValues] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const submit = async (event) => {
    event.preventDefault()
    if (submitting) return
    const nextErrors = {}
    if (!values.email.trim()) nextErrors.email = 'Admin email is required.'
    if (!values.password) nextErrors.password = 'Password is required.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    setSubmitting(true)
    setStatus({ type: 'loading', message: 'Signing in…' })
    try {
      await adminLogin(values)
      navigate('/admin', { replace: true })
    } catch (error) {
      setStatus({ type: 'error', message: error instanceof Error ? error.message : 'Login failed.' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="admin-login">
      <motion.section
        className="admin-login__panel"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="admin-login__brand"><span>AB</span><p>CONSTRUCTIONS<br /><b>ADMIN</b></p></div>
        <LockKeyhole className="admin-login__lock" size={30} />
        <h1>Admin Login</h1>
        <p className="admin-login__copy">Sign in to manage customer enquiries.</p>
        <form onSubmit={submit} noValidate>
          <label>
            <span>Admin email</span>
            <input name="email" type="email" value={values.email} onChange={handleChange} />
            {errors.email && <small>{errors.email}</small>}
          </label>
          <label>
            <span>Password</span>
            <div className="admin-password">
              <input name="password" type={showPassword ? 'text' : 'password'} value={values.password} onChange={handleChange} />
              <button type="button" onClick={() => setShowPassword((shown) => !shown)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
            {errors.password && <small>{errors.password}</small>}
          </label>
          <button className="admin-login__submit" type="submit" disabled={submitting}>
            {submitting ? 'Signing in…' : 'Login'}
          </button>
          {status.message && status.type !== 'idle' && (
            <p className={`admin-status admin-status--${status.type}`} role={status.type === 'error' ? 'alert' : 'status'}>{status.message}</p>
          )}
        </form>
      </motion.section>
    </main>
  )
}

export default AdminLogin
