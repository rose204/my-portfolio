import { motion } from 'framer-motion';
import { Car, Network, Flame, ArrowRight } from 'lucide-react';

const projects = [
  {
    icon: <Car size={40} />,
    iconColor: 'var(--rose)',
    bg: 'linear-gradient(135deg, #fdf6f0, #f5e8dc)',
    tags: [
      { label: 'Arduino UNO', accent: true },
      { label: 'L298N' },
      { label: 'HC-05' },
    ],
    title: 'Bluetooth-Controlled Robotic Car',
    desc: 'Engineered a remotely-controlled vehicle with Bluetooth interface, integrating motor controllers for precision movement and real-time response.',
    linkColor: 'var(--rose)',
    num: '01',
  },
  {
    icon: <Network size={40} />,
    iconColor: '#ef4444',
    bg: 'linear-gradient(135deg, #fdf0ee, #f8e0dc)',
    tags: [
      { label: 'ARP Spoofing', accent: true },
      { label: 'Wireshark' },
      { label: 'Kali Linux' },
    ],
    title: 'Man-in-the-Middle Attack Sim',
    desc: 'Conducted network traffic analysis via ARP spoofing to simulate and identify critical attack vectors and develop countermeasures.',
    linkColor: '#ef4444',
    num: '02',
  },
  {
    icon: <Flame size={40} />,
    iconColor: '#a855f7',
    bg: 'linear-gradient(135deg, #f8f4ff, #ede0f8)',
    tags: [
      { label: 'Arduino R3', accent: true },
      { label: 'SIM900A' },
      { label: 'Sensors' },
    ],
    title: 'Fire & Smoke Detection System',
    desc: 'Built an early-warning sensory system using flame & smoke detectors with automated SMS alert notifications via GSM module.',
    linkColor: '#a855f7',
    num: '03',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section" style={{ borderTop: '1px solid var(--border)', paddingLeft: 0, paddingRight: 0 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 8vw' }}>
        <div className="section-label">
          <span className="section-number">03</span>
          <div className="section-line" />
          <span className="section-title">SELECTED WORK</span>
        </div>

        <div className="projects-header">
          <motion.h2
            className="projects-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Things I've<br /><span style={{ color: 'var(--rose)' }}>Built.</span>
          </motion.h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: 'var(--text-muted)', letterSpacing: '0.08em', fontWeight: 500 }}>
            ← DRAG TO EXPLORE →
          </p>
        </div>
      </div>

      <div className="projects-scroll">
        {projects.map((p, i) => (
          <motion.div
            className="project-card"
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
          >
            <div className="project-visual" style={{ background: p.bg }}>
              <span style={{ color: p.iconColor }} className="icon-display">{p.icon}</span>
              <span className="corner-number">{p.num}</span>
            </div>
            <div className="project-body">
              <div>
                <div className="project-tags">
                  {p.tags.map((t, j) => (
                    <span className="tag" key={j} style={t.accent ? { borderColor: p.linkColor + '44', color: p.linkColor } : {}}>
                      {t.label}
                    </span>
                  ))}
                </div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
              <div className="project-link" style={{ color: p.linkColor }}>
                <span>System Log</span>
                <ArrowRight size={14} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
