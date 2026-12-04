import MainLayout from './layouts/MainLayout';
import About from './sections/About';
import Contact from './sections/Contact';
import Design from './sections/Design';
import Experience from './sections/Experience';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Skills from './sections/Skills';

function App() {

  return (
    <MainLayout>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Design />
      <Experience />
      <Contact />
    </MainLayout>
  );
}

export default App
