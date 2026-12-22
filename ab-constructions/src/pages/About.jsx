import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  Hammer,
  Lightbulb,
  ShieldCheck,
  Handshake,
  Check,
} from 'lucide-react'
import './About.css'

const heroImage =
  'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=88'

const reveal = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.22 },
  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
}

const values = [
  { title: 'Quality', text: 'Maintaining high construction standards.', icon: Award },
  { title: 'Integrity', text: 'Working with honesty and transparency.', icon: Handshake },
  { title: 'Safety', text: 'Prioritizing safe construction practices.', icon: ShieldCheck },
  { title: 'Innovation', text: 'Adopting practical and effective solutions.', icon: Lightbulb },
  { title: 'Commitment', text: 'Focusing on customer satisfaction.', icon: Check },
]

const highlights = [
  'Engineering-focused approach.',
  'Quality-conscious execution.',
  'Professional project planning.',
  'Customer-oriented service.',
]

function About() {
  return (
    <main className="about-page">
      <section className="about-hero" aria-labelledby="about-title">
        <motion.div
          className="about-hero__image"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ opacity: { duration: 0.9 }, scale: { duration: 7, ease: 'linear' } }}
          style={{ backgroundImage: `url("${heroImage}")` }}
        />
        <div className="about-hero__overlay" />
        <div className="site-container about-hero__content">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.65 }}
          >
            ABOUT AB CONSTRUCTIONS
          </motion.p>
          <motion.h1
            id="about-title"
            initial={{ opacity: 0, y: 42 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            BUILDING TRUST.
            <span> CREATING THE FUTURE.</span>
          </motion.h1>
          <motion.p
            className="about-hero__description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.7 }}
          >
            Driven by engineering expertise and a commitment to quality construction.
          </motion.p>
          <motion.nav
            className="breadcrumb"
            aria-label="Breadcrumb"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <Link to="/">Home</Link>
            <span>/</span>
            <span>About Us</span>
          </motion.nav>
        </div>
      </section>

      <section className="about-intro about-section">
        <div className="site-container about-intro__grid">
          <motion.div
            className="about-intro__image-wrap"
            initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
            whileInView={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="about-intro__accent" />
            <img
              src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1400&q=88"
              alt="Modern architectural building"
              loading="lazy"
            />
          </motion.div>
          <motion.div className="about-intro__copy" {...reveal}>
            <p className="about-eyebrow">Who We Are</p>
            <h2>BUILT ON ENGINEERING PURPOSE.</h2>
            <p>
              AB CONSTRUCTIONS is a construction company focused on delivering dependable building
              solutions through professional engineering practices, quality workmanship and attention
              to detail.
            </p>
            <p>
              We remain committed to customer satisfaction and responsible project execution, applying
              careful planning and practical thinking to every phase of construction.
            </p>
            <blockquote>STRONG FOUNDATIONS. LASTING IMPACT.</blockquote>
          </motion.div>
        </div>
      </section>

      <section className="mission-vision">
        <motion.div className="mission-vision__panel mission-panel" {...reveal}>
          <div className="mission-vision__visual mission-visual">
            <Hammer size={64} strokeWidth={1} />
          </div>
          <div className="mission-vision__copy">
            <p className="about-eyebrow">Our Purpose</p>
            <h2>OUR MISSION</h2>
            <p>
              To deliver quality construction solutions through engineering excellence, careful
              planning and professional execution.
            </p>
          </div>
        </motion.div>
        <motion.div className="mission-vision__panel vision-panel" {...reveal}>
          <div className="mission-vision__copy">
            <p className="about-eyebrow">Our Direction</p>
            <h2>OUR VISION</h2>
            <p>
              To become a trusted construction company recognized for quality, reliability and
              customer satisfaction.
            </p>
          </div>
          <div className="mission-vision__visual vision-visual">
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=85"
              alt="Modern commercial interior"
              loading="lazy"
            />
          </div>
        </motion.div>
      </section>

      <section className="values about-section">
        <div className="site-container">
          <motion.div className="values__heading" {...reveal}>
            <p className="about-eyebrow">What Defines Us</p>
            <h2>WHAT DEFINES US</h2>
          </motion.div>
          <motion.div
            className="values__grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          >
            {values.map((value) => {
              const Icon = value.icon
              return (
                <motion.article
                  className="value-item"
                  key={value.title}
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  whileHover={{ y: -7 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Icon size={30} strokeWidth={1.5} />
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </motion.article>
              )
            })}
          </motion.div>
        </div>
      </section>

      <section className="engineering-excellence">
        <motion.div
          className="engineering-excellence__image"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9 }}
        >
          <img
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=2000&q=88"
            alt="Construction structure and workers"
            loading="lazy"
          />
        </motion.div>
        <div className="engineering-excellence__overlay" />
        <motion.div className="site-container engineering-excellence__content" {...reveal}>
          <p className="about-eyebrow">Engineering Excellence</p>
          <h2>ENGINEERING EVERY DETAIL WITH PRECISION.</h2>
          <p>
            Every construction project requires thoughtful planning, technical knowledge and attention
            to detail. Our approach focuses on combining engineering principles with practical
            construction solutions.
          </p>
        </motion.div>
      </section>

      <section className="why-choose about-section">
        <div className="site-container">
          <motion.div className="why-choose__heading" {...reveal}>
            <p className="about-eyebrow">Why AB Constructions</p>
            <h2>WHY CHOOSE AB CONSTRUCTIONS?</h2>
          </motion.div>
          <div className="why-choose__grid">
            {highlights.map((highlight, index) => (
              <motion.div
                className="why-item"
                key={highlight}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                <span>0{index + 1}</span>
                <h3>{highlight}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta">
        <motion.div className="about-cta__inner" {...reveal}>
          <p className="about-eyebrow">Start a Conversation</p>
          <h2>LET&apos;S BUILD SOMETHING MEANINGFUL.</h2>
          <p>
            Have a construction project in mind? Connect with AB CONSTRUCTIONS and discuss your
            requirements.
          </p>
          <div className="about-cta__actions">
            <Link className="about-cta__button about-cta__button--primary" to="/projects">
              EXPLORE OUR PROJECTS <ArrowRight size={18} />
            </Link>
            <Link className="about-cta__button" to="/contact">
              CONTACT US <ArrowRight size={18} />
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  )
}

export default About
