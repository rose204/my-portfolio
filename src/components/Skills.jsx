import { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Terminal, ShieldAlert, Box, Brain, Award } from 'lucide-react';

function SkillBar({ label, targetWidth, color }) {
  const ref = useRef(null);
  const [width, setWidth] = useState('0%');

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTimeout(() => setWidth(targetWidth), 200);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [targetWidth]);

  return (
    <div className="skill-bar-row" ref={ref}>
      <span className="skill-bar-label">{label}</span>
      <div className="skill-bar-track">
        <div className="skill-bar-fill" style={{ width, background: color }} />
      </div>
    </div>
  );
}

export default function Skills() {
  const [certModal, setCertModal] = useState(null);

  const openCert = useCallback((path) => setCertModal(path), []);
  const closeCert = useCallback(() => setCertModal(null), []);

  const skillCards = [
    {
      icon: <Terminal size={22} />,
      title: 'Development',
      glowColor: 'rgba(200,149,108,0.10)',
      iconBg: 'linear-gradient(135deg, rgba(200,149,108,0.18), rgba(200,149,108,0.06))',
      iconBorder: 'rgba(200,149,108,0.25)',
      iconColor: 'var(--rose)',
      barColor: 'var(--rose)',
      bars: [
        { label: 'Python', width: '85%' },
        { label: 'Web Development', width: '80%' },
        { label: 'App Development', width: '70%' },
      ],
    },
    {
      icon: <ShieldAlert size={22} />,
      title: 'Cybersecurity',
      glowColor: 'rgba(175, 80, 60, 0.08)',
      iconBg: 'linear-gradient(135deg, rgba(175,80,60,0.15), rgba(175,80,60,0.05))',
      iconBorder: 'rgba(175,80,60,0.2)',
      iconColor: '#b05040',
      barColor: '#b05040',
      bars: [
        { label: 'ARP Spoofing', width: '90%' },
        { label: 'Network Monitoring', width: '80%' },
        { label: 'Threat Simulation', width: '75%' },
      ],
    },
    {
      icon: <Box size={22} />,
      title: 'Tools & Tech',
      glowColor: 'rgba(201,169,110,0.10)',
      iconBg: 'linear-gradient(135deg, rgba(201,169,110,0.18), rgba(201,169,110,0.06))',
      iconBorder: 'rgba(201,169,110,0.25)',
      iconColor: 'var(--gold)',
      tags: ['SQL', 'Linux', 'Blockchain', 'Bitcoin', 'Git', 'Arduino'],
    },
    {
      icon: <Brain size={22} />,
      title: 'Soft Skills',
      glowColor: 'rgba(130,90,160,0.08)',
      iconBg: 'linear-gradient(135deg, rgba(130,90,160,0.15), rgba(130,90,160,0.05))',
      iconBorder: 'rgba(130,90,160,0.2)',
      iconColor: '#7c5090',
      tags: ['Problem Solving', 'Logical Thinking', 'Conflict Resolution', 'AI Awareness'],
    },
  ];

  const certifications = [
    { name: 'Flutter for Beginners', path: 'certs/flutter.jpeg' },
    { name: 'Introduction to SQL', path: 'certs/sql.jpeg' },
    { name: 'Blockchain Beyond Bitcoin', path: 'certs/blockchain.jpeg' },
    { name: 'Cybersecurity Fundamentals', path: null },
    { name: 'Linux Administration', path: 'certs/linux.jpeg' },
    { name: 'Data Structures & Algorithms', path: null },
    { name: 'Object-Oriented Programming', path: null },
    { name: 'Software Testing & QA', path: null },
  ];

  return (
    <>
      <section id="skills" className="section" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="section-inner">
          <div className="section-label">
            <span className="section-number">02</span>
            <div className="section-line" />
            <span className="section-title">EXPERTISE</span>
          </div>

          <div className="skills-grid">
            {skillCards.map((card, i) => (
              <motion.div
                className="skill-card"
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="skill-card-glow" style={{ background: `radial-gradient(circle, ${card.glowColor} 0%, transparent 70%)` }} />
                <div
                  className="skill-icon-box"
                  style={{ background: card.iconBg, border: `1.5px solid ${card.iconBorder}`, color: card.iconColor }}
                >
                  {card.icon}
                </div>
                <h3>{card.title}</h3>

                {card.bars ? (
                  <div>
                    {card.bars.map((b, j) => (
                      <SkillBar key={j} label={b.label} targetWidth={b.width} color={card.barColor} />
                    ))}
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    {card.tags.map((t, j) => <span className="tag" key={j}>{t}</span>)}
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Certifications */}
          <motion.div
            className="cert-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="cert-header">
              <Award size={20} style={{ color: 'var(--rose)' }} />
              <h3>Certifications & Training</h3>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {certifications.map((c, i) => (
                <span
                  className={`tag ${c.path ? 'cert-tag' : ''}`}
                  key={i}
                  onClick={c.path ? () => openCert(c.path) : undefined}
                  style={c.path ? { cursor: 'pointer', borderColor: 'var(--rose-light)' } : {}}
                >
                  {c.name}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Certificate Modal */}
      <div className={`modal-overlay ${certModal ? 'active' : ''}`} onClick={closeCert}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close" onClick={closeCert}>✕</button>
          {certModal && <img src={certModal} alt="Certificate" />}
        </div>
      </div>
    </>
  );
}
