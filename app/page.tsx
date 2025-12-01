import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Realisations from './components/Realisations';
import Education from './components/Education';
import Activities from './components/Activities';
import Languages from './components/Languages';
import Interests from './components/Interests';
import Contact from './components/Contact';

export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      <div id="home">
        <Hero />
      </div>
      <About />
      <Experience />
      <Skills />
      <Realisations />
      <Education />
      <Activities />
      <Languages />
      <Interests />
      <Contact />
    </main>
  );
}
