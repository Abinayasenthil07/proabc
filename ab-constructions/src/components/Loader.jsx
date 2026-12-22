import { motion } from 'framer-motion'

function Loader() {
  return (
    <div className="grid min-h-[50vh] place-items-center" role="status" aria-label="Loading">
      <motion.div
        className="h-12 w-12 border-2 border-white/20 border-t-[#F5B82E]"
        animate={{ rotate: 360 }}
        transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  )
}

export default Loader
