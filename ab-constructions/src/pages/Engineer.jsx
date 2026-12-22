import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Building2,
  ClipboardCheck,
  HardHat,
  Ruler,
} from 'lucide-react'
import './Engineer.css'

const heroImage =
  'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=88'

const portraitImage =
  'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=1100&q=88'

const expertise = [
  {
    title: 'Structural Engineering',
    text: 'Areas of expertise to be confirmed by the company.',
    icon: Ruler,
  },
  {
    title: 'Construction Planning',
    text: 'Areas of expertise to be confirmed by the company.',
    icon: ClipboardCheck,
  },
  {
    title: 'Site Supervision',
    text: 'Areas of expertise to be confirmed by the company.',
    icon: HardHat,
  },
  {
    title: 'Quality Control',
    text: 'Areas of expertise to be confirmed by the company.',
    icon: Building2,
  },
]

const process = [
  'Understanding customer requirements',
  'Technical planning',
  'Quality-conscious execution',
  'Construction progress monitoring',
  'Attention to project details',
]

const reveal = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.22 },
  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
}

function Engineer() {
  return (
    <main className="engineer-page">
      <section className="engineer-hero" aria-labelledby="engineer-title">
        <motion.div
          className="engineer-hero__image"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ opacity: { duration: 0.9 }, scale: { duration: 7, ease: 'linear' } }}
          style={{ backgroundImage: `url("${heroImage}")` }}
        />
        <div className="engineer-hero__overlay" />
        <div className="site-container engineer-hero__content">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.65 }}
          >
            THE EXPERT BEHIND THE ENGINEERING
          </motion.p>
          <motion.h1
            id="engineer-title"
            initial={{ opacity: 0, y: 42 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            ENGINEERING VISION.
            <span> BUILDING EXCELLENCE.</span>
          </motion.h1>
          <motion.p
            className="engineer-hero__description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.7 }}
          >
            Driven by technical knowledge, professional commitment and a passion for construction.
          </motion.p>
          <motion.nav
            className="engineer-breadcrumb"
            aria-label="Breadcrumb"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Our Engineer</span>
          </motion.nav>
        </div>
      </section>

      <section className="engineer-profile">
        <div className="site-container engineer-profile__grid">
          <motion.div
            className="engineer-profile__portrait"
            initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
            whileInView={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="engineer-profile__accent" />
            <img src={portraitImage} alt="Engineer portrait placeholder" loading="lazy" />
            <span className="engineer-profile__placeholder">Portrait Placeholder</span>
          </motion.div>

          <motion.div className="engineer-profile__content" {...reveal}>
            <p className="engineer-eyebrow">Meet Our Engineer</p>
            <h2>MEET OUR ENGINEER</h2>
            <dl className="engineer-details">
              <div>
                <dt>Name</dt>
                <dd>[ENGINEER NAME]</dd>
              </div>
              <div>
                <dt>Designation</dt>
                <dd>Civil Engineer</dd>
              </div>
              <div>
                <dt>Qualification</dt>
                <dd>[EDUCATIONAL QUALIFICATION]</dd>
              </div>
              <div>
                <dt>Experience</dt>
                <dd>[YEARS OF EXPERIENCE]</dd>
              </div>
              <div>
                <dt>Specialization</dt>
                <dd>[AREA OF EXPERTISE]</dd>
              </div>
            </dl>
            <p className="engineer-profile__intro">
              At AB CONSTRUCTIONS, engineering knowledge and practical construction experience form
              the foundation of our approach. Our engineering leadership focuses on thoughtful
              planning, technical precision and quality-conscious project execution.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="engineer-expertise">
        <div className="site-container">
          <motion.div className="engineer-section-heading" {...reveal}>
            <p className="engineer-eyebrow">Areas to be confirmed</p>
            <h2>EXPERTISE THAT BUILDS CONFIDENCE</h2>
          </motion.div>
          <motion.div
            className="expertise-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.18 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          >
            {expertise.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.article
                  className="expertise-item"
                  key={item.title}
                  variants={{
                    hidden: { opacity: 0, y: 26 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="expertise-item__top">
                    <span>0{index + 1}</span>
                    <Icon size={32} strokeWidth={1.5} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </motion.article>
              )
            })}
          </motion.div>
        </div>
      </section>

      <section className="engineer-process">
        <div className="site-container">
          <motion.div className="engineer-section-heading engineer-section-heading--light" {...reveal}>
            <p className="engineer-eyebrow">Professional Approach</p>
            <h2>THE APPROACH BEHIND EVERY PROJECT</h2>
          </motion.div>
          <div className="process-track">
            {process.map((step, index) => (
              <motion.article
                className="process-step"
                key={step}
                initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                <span>0{index + 1}</span>
                <div className="process-step__line" />
                <h3>{step}</h3>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="engineer-quote">
        <div
          className="engineer-quote__background"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=88")',
          }}
        />
        <div className="engineer-quote__overlay" />
        <motion.blockquote
          className="site-container engineer-quote__content"
          initial={{ opacity: 0, y: 38 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span>GOOD ENGINEERING</span> IS NOT JUST ABOUT BUILDING STRUCTURES.
          <strong> IT IS ABOUT BUILDING TRUST.</strong>
        </motion.blockquote>
      </section>

      <section className="engineer-cta">
        <motion.div className="engineer-cta__inner" {...reveal}>
          <p className="engineer-eyebrow">Start a Conversation</p>
          <h2>LET&apos;S DISCUSS YOUR NEXT PROJECT.</h2>
          <p>Connect with AB CONSTRUCTIONS to discuss your construction requirements.</p>
          <Link className="engineer-cta__button" to="/contact">
            GET IN TOUCH <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>
    </main>
  )
}

export default Engineer
