import React, { useContext } from 'react';
import { ThemeContext } from 'styled-components';
import NavBar from './components/NavBar';
import Particles from './components/Particles';
import Home from './components/Home';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Resume from './components/Resume';

function MainApp() {
  const theme = useContext(ThemeContext);
  const particleColor = theme?.bsPrimaryVariant === 'dark' ? '#ffffff' : '#111827';

  return (
    <div className="MainApp">
      <div className="site-background" aria-hidden="true">
        <Particles
          key={particleColor}
          particleColors={[particleColor]}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover
          alphaParticles={false}
          disableRotation={false}
          pixelRatio={1}
        />
      </div>

      <NavBar />

      <main className="main">
        <section id="home" className="page-section page-section--home">
          <Home />
        </section>

        <section id="about" className="page-section">
          <About header="About" />
        </section>

        <section id="skills" className="page-section">
          <Skills header="Skills" />
        </section>

        <section id="education" className="page-section">
          <Education header="Education" />
        </section>

        <section id="experience" className="page-section">
          <Experience header="Experience" />
        </section>

        <section id="projects" className="page-section">
          <Projects header="Featured Projects" />
        </section>

        <section id="resume" className="page-section">
          <Resume header="Resume" />
        </section>
      </main>
    </div>
  );
}

export default MainApp;