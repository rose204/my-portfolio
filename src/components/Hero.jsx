import { motion } from 'framer-motion';
import { ArrowDown, Mail } from 'lucide-react';

const LinkedinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        {/* Left — Text */}
        <div className="hero-text">


          <motion.h1
            className="hero-name"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            DILROZ
          </motion.h1>
          <motion.h1
            className="hero-name"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            style={{ marginBottom: '40px' }}
          >
            <span className="outline">KARIM</span><span className="dot">.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.div
            className="hero-subtitle-row"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="hero-subtitle-line" />
            <p className="hero-subtitle">Junior Software Engineer // Karachi, PK</p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="hero-cta-row"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <a href="#projects" className="btn-primary">
              Explore Work <ArrowDown size={14} />
            </a>
            <a href="https://www.linkedin.com/in/dilrose-karim-95b897261/" target="_blank" rel="noreferrer" className="btn-icon">
              <LinkedinIcon />
            </a>
            <a href="mailto:karimdilrose@gmail.com" className="btn-icon">
              <Mail size={18} />
            </a>
          </motion.div>
        </div>

        {/* Right — Profile Image */}
        <motion.div
          className="hero-image-wrapper"
          initial={{ opacity: 0, scale: 0.88, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, type: 'spring', stiffness: 80 }}
        >
          <div className="hero-image-container">
            {/* Decorative dot grid */}
            <div className="hero-image-deco deco-dot-grid">
              {[...Array(16)].map((_, i) => <span key={i} />)}
            </div>

            {/* Main image frame */}
            <div className="hero-image-frame">
              <img src="/profile.jpg" alt="Dilroz Karim — Junior Software Engineer" />
            </div>

            {/* Decorative rings */}
            <div className="hero-image-deco deco-ring" />
            <div className="hero-image-deco deco-ring-2" />


          </div>
        </motion.div>
      </div>

      {/* Scroll Hint */}
      <div className="scroll-hint">
        <span>SCROLL</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}
