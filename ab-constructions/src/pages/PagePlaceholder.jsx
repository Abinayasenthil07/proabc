import { motion } from 'framer-motion'

function PagePlaceholder({ title }) {
  return (
    <motion.main
      className="page-placeholder"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div>
        <p className="page-placeholder__eyebrow">AB CONSTRUCTIONS</p>
        <h1>{title}</h1>
      </div>
    </motion.main>
  )
}

export default PagePlaceholder
