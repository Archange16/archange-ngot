import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChoose from './components/WhyChoose';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Realisations from './components/Realisations';
import Certifications from './components/Certifications';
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
      <Services />
      <WhyChoose />
      <Realisations />
      <Experience />
      <Skills />
      <Certifications />
      <Education />
      <Activities />
      <Languages />
      <Interests />
      <Contact />
    </main>
  );
}
