import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Building2, DraftingCompass, Home, Hammer } from 'lucide-react'
import './Services.css'

const heroImage =
  'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=88'

const services = [
  {
    number: '01',
    title: 'Residential Construction',
    description:
      'Building comfortable and functional residential spaces with attention to structural quality, planning and finishing.',
    image:
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=88',
    icon: Home,
  },
  {
    number: '02',
    title: 'Commercial Construction',
    description:
      'Developing professional commercial spaces with a focus on functionality, structural planning and construction quality.',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=88',
    icon: Building2,
  },
  {
    number: '03',
    title: 'Structural Engineering',
    description:
      'Supporting construction projects through engineering-focused structural planning and technical considerations.',
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=88',
    icon: DraftingCompass,
  },
  {
    number: '04',
    title: 'Renovation & Development',
    description:
      'Improving existing spaces through thoughtful renovation planning, practical development and construction execution.',
    image:
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=88',
    icon: Hammer,
  },
]

const approach = [
  ['01', 'Understand', 'Review project requirements and intended outcomes.'],
  ['02', 'Plan', 'Define practical technical and construction considerations.'],
  ['03', 'Execute', 'Coordinate quality-conscious construction work.'],
  ['04', 'Review', 'Monitor progress and attention to project details.'],
]

const reveal = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.22 },
  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
}

function Services() {
  return (
    <main className="services-page">
      <section className="services-hero" aria-labelledby="services-title">
        <motion.div
          className="services-hero__image"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ opacity: { duration: 0.9 }, scale: { duration: 7, ease: 'linear' } }}
          style={{ backgroundImage: `url("${heroImage}")` }}
        />
        <div className="services-hero__overlay" />
        <div className="site-container services-hero__content">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.65 }}
          >
            WHAT WE DO
          </motion.p>
          <motion.h1
            id="services-title"
            initial={{ opacity: 0, y: 42 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            ENGINEERING SOLUTIONS.
            <span> BUILT AROUND YOU.</span>
          </motion.h1>
          <motion.p
            className="services-hero__description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.7 }}
          >
            Delivering practical construction solutions through engineering knowledge, quality and
            professional execution.
          </motion.p>
          <motion.nav
            className="services-breadcrumb"
            aria-label="Breadcrumb"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Our Services</span>
          </motion.nav>
        </div>
      </section>

      <section className="services-showcase">
        <div className="site-container">
          <motion.div className="services-showcase__heading" {...reveal}>
            <p className="services-eyebrow">Capabilities</p>
            <h2>OUR EXPERTISE. YOUR VISION.</h2>
          </motion.div>

          <div className="service-editorial">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.article
                  className={`service-editorial__item ${index % 2 ? 'service-editorial__item--reverse' : ''}`}
                  key={service.title}
                  initial={{ opacity: 0, y: 42 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="service-editorial__image">
                    <img src={service.image} alt="" loading="lazy" />
                    <span>{service.number}</span>
                  </div>
                  <div className="service-editorial__copy">
                    <Icon size={34} strokeWidth={1.4} />
                    <p>{service.number} / Service</p>
                    <h3>{service.title}</h3>
                    <p className="service-editorial__description">{service.description}</p>
                    <Link to="/contact">
                      Discuss this service <ArrowRight size={18} />
                    </Link>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="services-approach">
        <div className="site-container">
          <motion.div className="services-section-heading" {...reveal}>
            <p className="services-eyebrow">How We Work</p>
            <h2>A CLEAR APPROACH FROM IDEA TO EXECUTION</h2>
          </motion.div>
          <motion.div
            className="services-approach__grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.18 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          >
            {approach.map(([number, title, text]) => (
              <motion.article
                key={title}
                variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
              >
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="services-cta">
        <motion.div className="services-cta__inner" {...reveal}>
          <p className="services-eyebrow">Start a Conversation</p>
          <h2>READY TO DISCUSS YOUR REQUIREMENTS?</h2>
          <p>Connect with AB CONSTRUCTIONS to explore the right construction approach for your project.</p>
          <div className="services-cta__actions">
            <Link className="services-cta__button services-cta__button--primary" to="/contact">
              GET IN TOUCH <ArrowRight size={18} />
            </Link>
            <Link className="services-cta__button" to="/projects">
              VIEW PROJECTS <ArrowRight size={18} />
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  )
}

export default Services
