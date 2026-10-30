import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

function AnimatedCounter({ target }) {
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        let current = 0;
        const increment = target / 40;
        const update = () => {
          if (current < target) {
            current += increment;
            if (ref.current) ref.current.textContent = Math.ceil(current);
            requestAnimationFrame(update);
          } else {
            if (ref.current) ref.current.textContent = target + '+';
          }
        };
        update();
      }
    }, { threshold: 0.5 });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <div className="stat-value" ref={ref}>0</div>;
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section-inner">
        {/* Label */}
        <div className="section-label">
          <span className="section-number">01</span>
          <div className="section-line" />
          <span className="section-title">ABOUT ME</span>
        </div>

        <div className="about-grid">
          {/* Left */}
          <div>
            <motion.h2
              className="about-heading"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
            >
              I build bridges between <span className="highlight-pink">hardware</span> and <span className="highlight-dark">software</span>.
            </motion.h2>
            <motion.p
              className="about-desc"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Motivated Software Engineering student with hands-on experience in hardware-software integration,
              Arduino development, and cybersecurity simulations. I thrive at the intersection of physical computing
              and digital security.
            </motion.p>

            {/* Stats */}
            <motion.div
              className="stats-grid"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {[
                { target: 3, label: 'Projects' },
                { target: 7, label: 'Certifications' },
                { target: 3, label: 'Yrs Learning' },
              ].map((s, i) => (
                <div className="stat-card" key={i}>
                  <AnimatedCounter target={s.target} />
                  <p className="stat-label">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Code Block */}
          <motion.div
            className="code-block"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="code-header">
              <div className="code-dot red" />
              <div className="code-dot yellow" />
              <div className="code-dot green" />
              <span className="code-header-title">dilroz.config.js</span>
            </div>
            <div className="code-body">
              {[
                { num: '1', content: <><span className="code-keyword">const</span> <span className="code-function">developer</span> = {'{'}</> },
                { num: '2', content: <>&nbsp;&nbsp;<span className="code-property">name</span>: <span className="code-string">"Dilroz Karim"</span>,</> },
                { num: '3', content: <>&nbsp;&nbsp;<span className="code-property">role</span>: <span className="code-string">"Jr. Software Engineer"</span>,</> },
                { num: '4', content: <>&nbsp;&nbsp;<span className="code-property">location</span>: <span className="code-string">"Karachi, Pakistan"</span>,</> },
                { num: '5', content: <>&nbsp;&nbsp;<span className="code-property">education</span>: {'{'}</> },
                { num: '6', content: <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-property">degree</span>: <span className="code-string">"BS Software Eng."</span>,</> },
                { num: '7', content: <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-property">university</span>: <span className="code-string">"Ziauddin Univ."</span>,</> },
                { num: '8', content: <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-property">year</span>: <span className="code-number">2023</span>-<span className="code-number">2026</span>,</> },
                { num: '9', content: <>&nbsp;&nbsp;{'}'}, </> },
                { num: '10', content: <>&nbsp;&nbsp;<span className="code-property">passions</span>: [</> },
                { num: '11', content: <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-string">"Hardware Integration"</span>,</> },
                { num: '12', content: <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-string">"Cybersecurity"</span>,</> },
                { num: '13', content: <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-string">"IoT Systems"</span>,</> },
                { num: '14', content: <>&nbsp;&nbsp;],</> },
                { num: '15', content: <>{'}'};</> },
                { num: '16', content: <></> },
                { num: '17', content: <span className="code-comment">// Let's build something extraordinary.</span> },
              ].map((line, i) => (
                <div key={i}>
                  <span className="code-line-num">{line.num}</span>
                  {line.content}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
