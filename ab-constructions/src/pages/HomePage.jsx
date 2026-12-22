import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, Building2, HardHat, Ruler, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import './HomePage.css'

const heroImage =
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=88'

const highlights = [
  { title: 'Engineering Expertise', icon: Ruler },
  { title: 'Quality Construction', icon: HardHat },
  { title: 'Professional Execution', icon: Building2 },
  { title: 'Customer Commitment', icon: Users },
]

const projects = [
  {
    title: 'Sample Commercial Form',
    category: 'Commercial · Placeholder',
    image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=85',
  },
  {
    title: 'Sample Residential Study',
    category: 'Residential · Placeholder',
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85',
  },
  {
    title: 'Sample Urban Structure',
    category: 'Mixed Use · Placeholder',
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=85',
  },
]

const services = [
  {
    title: 'Residential Construction',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Commercial Construction',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Structural Engineering',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Renovation & Development',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=85',
  },
]

const reveal = {
  initial: { opacity: 0, y: 38 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.22 },
  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
}

function HomePage() {
  return (
    <main>
      <section className="hero" aria-labelledby="hero-heading">
        <motion.div
          className="hero__image"
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ opacity: { duration: 1 }, scale: { duration: 9, ease: 'linear' } }}
          style={{ backgroundImage: `url("${heroImage}")` }}
        />
        <div className="hero__overlay" />
        <div className="site-container hero__content">
          <motion.p
            className="hero__eyebrow"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.65 }}
          >
            ENGINEERING EXCELLENCE | BUILDING TOMORROW
          </motion.p>
          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            WE BUILD MORE
            <span> THAN STRUCTURES.</span>
          </motion.h1>
          <motion.p
            className="hero__description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.7 }}
          >
            Creating exceptional spaces through engineering expertise, innovative construction
            and uncompromising quality.
          </motion.p>
          <motion.div
            className="hero__actions"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12, delayChildren: 0.85 } },
            }}
          >
            {[
              { label: 'EXPLORE OUR PROJECTS', to: '/projects', outline: false },
              { label: 'GET IN TOUCH', to: '/contact', outline: true },
            ].map((button) => (
              <motion.div
                key={button.label}
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              >
                <Link className={`hero-button ${button.outline ? 'hero-button--outline' : ''}`} to={button.to}>
                  {button.label}
                  <ArrowRight size={18} />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
        <motion.a
          href="#introduction"
          className="hero__scroll"
          aria-label="Scroll to introduction"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span>Scroll</span>
          <ArrowDown size={18} />
        </motion.a>
      </section>

      <section id="introduction" className="introduction section-pad">
        <div className="site-container introduction__grid">
          <motion.div className="introduction__copy" {...reveal}>
            <p className="section-eyebrow">AB CONSTRUCTIONS</p>
            <h2>BUILDING WITH PURPOSE. ENGINEERING WITH PRECISION.</h2>
            <p className="introduction__text">
              AB CONSTRUCTIONS is committed to delivering reliable construction solutions through
              engineering knowledge, quality workmanship and professional project execution.
            </p>
            <Link className="text-link" to="/about">
              EXPLORE ABOUT US <ArrowRight size={18} />
            </Link>
          </motion.div>
          <motion.div
            className="introduction__image"
            initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
            whileInView={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85"
              alt="Modern architectural interior"
            />
          </motion.div>
        </div>
      </section>

      <section className="highlights" aria-label="Company highlights">
        <div className="site-container highlights__grid">
          {highlights.map((item) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                className="highlight"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
              >
                <Icon size={28} strokeWidth={1.5} />
                <h3>{item.title}</h3>
              </motion.div>
            )
          })}
        </div>
      </section>

      <section className="projects-preview section-pad">
        <div className="site-container">
          <motion.div className="section-heading-row" {...reveal}>
            <div>
              <p className="section-eyebrow">Selected Preview</p>
              <h2>OUR WORK SPEAKS FOR ITSELF.</h2>
            </div>
            <Link className="outline-link" to="/projects">VIEW ALL PROJECTS <ArrowRight size={18} /></Link>
          </motion.div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.article
                className="project-card"
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
              >
                <Link to="/projects" aria-label={`View ${project.title}`}>
                  <div className="project-card__image">
                    <img src={project.image} alt="" loading="lazy" />
                  </div>
                  <div className="project-card__meta">
                    <p>{project.category}</p>
                    <h3>{project.title}</h3>
                    <span>VIEW PROJECT <ArrowRight size={16} /></span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="services-preview section-pad">
        <div className="site-container">
          <motion.div className="section-heading-row" {...reveal}>
            <div>
              <p className="section-eyebrow">What We Do</p>
              <h2>CAPABILITIES BUILT FOR DELIVERY.</h2>
            </div>
            <Link className="outline-link" to="/services">VIEW ALL SERVICES <ArrowRight size={18} /></Link>
          </motion.div>
          <div className="services-grid">
            {services.map((service, index) => (
              <motion.article
                key={service.title}
                className="service-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
              >
                <Link to="/services">
                  <img src={service.image} alt="" loading="lazy" />
                  <div className="service-card__shade" />
                  <div className="service-card__title">
                    <span>0{index + 1}</span>
                    <h3>{service.title}</h3>
                    <ArrowRight size={20} />
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <motion.div className="cta__inner" {...reveal}>
          <p className="section-eyebrow">Start a Conversation</p>
          <h2>HAVE A PROJECT IN MIND?</h2>
          <p>Let&apos;s turn your vision into a well-engineered reality.</p>
          <Link className="cta__button" to="/contact">DISCUSS YOUR PROJECT <ArrowRight size={18} /></Link>
        </motion.div>
      </section>
    </main>
  )
}

export default HomePage
