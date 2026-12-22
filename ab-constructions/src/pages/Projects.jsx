import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Expand } from 'lucide-react'
import { projects } from '../data/projects'
import ProjectModal from '../components/ProjectModal'
import './Projects.css'

const categories = ['All Projects', 'Residential', 'Commercial', 'Structural', 'Renovation']

const heroImage =
  'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=2000&q=88'

const reveal = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.22 },
  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
}

function Projects() {
  const [activeCategory, setActiveCategory] = useState('All Projects')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects = useMemo(
    () =>
      activeCategory === 'All Projects'
        ? projects
        : projects.filter((project) => project.category === activeCategory),
    [activeCategory],
  )

  return (
    <main className="projects-page">
      <section className="projects-hero" aria-labelledby="projects-title">
        <motion.div
          className="projects-hero__image"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ opacity: { duration: 0.9 }, scale: { duration: 7, ease: 'linear' } }}
          style={{ backgroundImage: `url("${heroImage}")` }}
        />
        <div className="projects-hero__overlay" />
        <div className="site-container projects-hero__content">
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            OUR PROJECT PORTFOLIO
          </motion.p>
          <motion.h1
            id="projects-title"
            initial={{ opacity: 0, y: 42 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            EVERY PROJECT <span>TELLS A STORY.</span>
          </motion.h1>
          <motion.p
            className="projects-hero__description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.7 }}
          >
            Explore the ideas, engineering and craftsmanship behind our construction portfolio.
          </motion.p>
          <motion.nav className="projects-breadcrumb" aria-label="Breadcrumb" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
            <Link to="/">Home</Link><span>/</span><span>Our Projects</span>
          </motion.nav>
        </div>
      </section>

      <section className="project-gallery-section">
        <div className="site-container">
          <motion.div className="project-gallery-heading" {...reveal}>
            <p className="projects-eyebrow">Selected Work</p>
            <h2>PORTFOLIO EXHIBITION</h2>
            <p>Demonstration project entries — verified AB CONSTRUCTIONS project information has not been supplied.</p>
          </motion.div>

          <div className="project-filters" role="group" aria-label="Filter projects">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={activeCategory === category ? 'is-active' : ''}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <motion.div layout className="project-gallery">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.article
                  layout
                  key={project.id}
                  className={`project-tile project-tile--${index % 4}`}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.45 }}
                >
                  <button type="button" onClick={() => setSelectedProject(project)} aria-label={`View ${project.name}`}>
                    <img src={project.image} alt={`${project.name} demonstration`} loading="lazy" />
                    <div className="project-tile__overlay" />
                    <div className="project-tile__number">0{projects.indexOf(project) + 1}</div>
                    <Expand className="project-tile__expand" size={22} />
                    <div className="project-tile__copy">
                      <p>{project.category} / Sample</p>
                      <h3>{project.name}</h3>
                      <span>{project.location}</span>
                    </div>
                  </button>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <section className="featured-project">
        <motion.div
          className="featured-project__image"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9 }}
        >
          <img src={projects[1].image} alt="Commercial architecture demonstration" loading="lazy" />
        </motion.div>
        <div className="featured-project__overlay" />
        <motion.div className="site-container featured-project__content" {...reveal}>
          <p className="projects-eyebrow">Featured Demonstration</p>
          <h2>{projects[1].name}</h2>
          <p>
            A full-width portfolio presentation using demonstration architectural imagery.
            Actual project details and status remain to be supplied.
          </p>
          <button type="button" onClick={() => setSelectedProject(projects[1])}>
            EXPLORE PROJECT <ArrowRight size={18} />
          </button>
        </motion.div>
      </section>

      <section className="projects-cta">
        <motion.div className="projects-cta__inner" {...reveal}>
          <p className="projects-eyebrow">New Project</p>
          <h2>READY TO START YOUR NEXT PROJECT?</h2>
          <p>Let&apos;s discuss your construction requirements and work towards your vision.</p>
          <div className="projects-cta__actions">
            <Link className="projects-cta__button projects-cta__button--primary" to="/quote">GET A QUOTE <ArrowRight size={18} /></Link>
            <Link className="projects-cta__button" to="/contact">CONTACT US <ArrowRight size={18} /></Link>
          </div>
        </motion.div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </main>
  )
}

export default Projects
