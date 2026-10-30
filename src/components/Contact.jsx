import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';

const LinkedinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

export default function Contact() {
  return (
    <section id="contact" className="section" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="section-inner" style={{ maxWidth: 900, margin: '0 auto' }}>
        {/* Label */}
        <div className="section-label">
          <span className="section-number">05</span>
          <div className="section-line" />
          <span className="section-title">CONTACT</span>
        </div>

        {/* Heading */}
        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Let's work<br /><span className="pink">together.</span></h2>
          <p>
            Currently seeking opportunities where I can apply my skills in hardware integration
            and cybersecurity to solve meaningful problems.
          </p>
        </motion.div>

        {/* Terminal */}
        <motion.div
          className="terminal"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="terminal-header">
            <div className="code-dot red" />
            <div className="code-dot yellow" />
            <div className="code-dot green" />
            <span className="code-header-title">contact@dilroz — bash</span>
          </div>
          <div className="terminal-body">
            <p><span className="terminal-prompt">dilroz@portfolio:~$</span> <span className="terminal-cmd">cat contact-info.txt</span></p>
            <br />
            <p><span className="terminal-output">╔════════════════════════════════════════════╗</span></p>
            <p>
              <span className="terminal-output">║&nbsp;&nbsp;</span>
              <span style={{ color: 'var(--rose)' }}>📧 Email</span>
              <span className="terminal-output">&nbsp;&nbsp;&nbsp;&nbsp;</span>
              <a href="mailto:karimdilrose@gmail.com" style={{ color: 'var(--text)', textDecoration: 'none', borderBottom: '1px dashed var(--rose-light)' }}>
                karimdilrose@gmail.com
              </a>
            </p>
            <p>
              <span className="terminal-output">║&nbsp;&nbsp;</span>
              <span style={{ color: '#7c5090' }}>🔗 LinkedIn</span>
              <span className="terminal-output">&nbsp;&nbsp;</span>
              <a href="https://www.linkedin.com/in/dilrose-karim-95b897261/" target="_blank" rel="noreferrer"
                style={{ color: 'var(--text)', textDecoration: 'none', borderBottom: '1px dashed #c9a0dc' }}>
                linkedin.com/in/dilrose-karim
              </a>
            </p>
            <p>
              <span className="terminal-output">║&nbsp;&nbsp;</span>
              <span style={{ color: 'var(--gold)' }}>📍 Location</span>
              <span className="terminal-output">&nbsp;&nbsp;</span>
              <span className="terminal-cmd">Karachi, Pakistan</span>
            </p>
            <p><span className="terminal-output">╚════════════════════════════════════════════╝</span></p>
            <br />
            <p><span className="terminal-prompt">dilroz@portfolio:~$</span> <span className="cursor-blink" /></p>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className="contact-cta-row"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <a href="mailto:karimdilrose@gmail.com" className="btn-primary">
            <Mail size={16} /> Send Email
          </a>
          <a href="https://www.linkedin.com/in/dilrose-karim-95b897261/" target="_blank" rel="noreferrer" className="btn-secondary">
            <LinkedinIcon /> LinkedIn
          </a>
        </motion.div>
      </div>
    </section>
  );
}
