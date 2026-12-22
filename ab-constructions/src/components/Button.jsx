import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

function Button({ children, to, href, variant = 'primary', type = 'button', onClick }) {
  const baseClasses =
    'inline-flex min-h-12 items-center justify-center px-6 text-sm font-semibold transition-colors duration-300'
  const variantClasses =
    variant === 'outline'
      ? 'border border-[#F5B82E] text-[#F5B82E] hover:bg-[#F5B82E] hover:text-[#111111]'
      : 'bg-[#F5B82E] text-[#111111] hover:bg-white'

  const content = (
    <motion.span
      className={`${baseClasses} ${variantClasses}`}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      {children}
    </motion.span>
  )

  if (to) return <Link to={to}>{content}</Link>
  if (href) return <a href={href}>{content}</a>
  return (
    <motion.button type={type} onClick={onClick} className={`${baseClasses} ${variantClasses}`} whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}>
      {children}
    </motion.button>
  )
}

export default Button
