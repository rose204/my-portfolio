import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';

export default function App() {
  return (
    <>
      {/* Background Elements */}
      <div className="bg-pattern" />
      <div className="bg-gradient-blob blob-1" />
      <div className="bg-gradient-blob blob-2" />
      <div className="bg-gradient-blob blob-3" />

      {/* Navigation */}
      <Navbar />

      {/* Sections */}
      <Hero />
      <div className="glow-divider" />
      <Marquee />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Contact />

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 DILROZ KARIM</p>
        <p>DESIGNED WITH <span className="pink">PRECISION</span></p>
      </footer>
    </>
  );
}
