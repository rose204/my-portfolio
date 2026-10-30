import { motion } from 'framer-motion';

const educationData = [
  {
    year: '2023 — 2026',
    title: 'BS Software Engineering',
    place: 'Ziauddin University',
    current: true,
  },
  {
    year: '2020 — 2022',
    title: 'Intermediate',
    place: 'Sky Higher Secondary School, Aliabad Hunza',
    current: false,
  },
  {
    year: '2021',
    title: 'Matriculation',
    place: 'Hasegawa Memorial Public School',
    current: false,
  },
];

export default function Education() {
  return (
    <section className="section" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="section-inner">
        <div className="section-label">
          <span className="section-number">04</span>
          <div className="section-line" />
          <span className="section-title">EDUCATION</span>
        </div>

        <div>
          {educationData.map((item, i) => (
            <motion.div
              className="edu-item"
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="edu-left">
                <span className="edu-year" style={!item.current ? { color: 'var(--text-muted)' } : {}}>{item.year}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.place}</p>
                </div>
              </div>
              {item.current && (
                <span className="tag" style={{ borderColor: 'var(--pink-300)', color: 'var(--pink-500)' }}>Current</span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
