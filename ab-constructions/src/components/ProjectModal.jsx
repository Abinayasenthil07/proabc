import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="project-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.div
            className="project-modal__panel"
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <button className="project-modal__close" type="button" onClick={onClose} aria-label="Close project details">
              <X size={24} />
            </button>
            <div className="project-modal__image">
              <img src={project.image} alt={`${project.name} demonstration`} />
              <span>Demonstration content</span>
            </div>
            <div className="project-modal__content">
              <p className="projects-eyebrow">{project.category}</p>
              <h2 id="project-modal-title">{project.name}</h2>
              <dl>
                <div><dt>Location</dt><dd>{project.location}</dd></div>
                <div><dt>Status</dt><dd>{project.status}</dd></div>
              </dl>
              <p>{project.description}</p>
              <div className="project-modal__gallery">
                {project.gallery.map((image, index) => (
                  <img key={image} src={image} alt={`${project.name} demonstration ${index + 1}`} loading="lazy" />
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default ProjectModal
