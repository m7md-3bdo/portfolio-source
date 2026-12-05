import { useLanguage } from './i18n/LanguageContext.jsx';
import { useParallax, useScrollReveal } from './hooks/useMotion.js';
import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import Hero from './components/sections/Hero.jsx';
import About from './components/sections/About.jsx';
import Skills from './components/sections/Skills.jsx';
import Projects from './components/sections/Projects.jsx';
import Journey from './components/sections/Journey.jsx';
import Contact from './components/sections/Contact.jsx';

export default function App() {
  const { t } = useLanguage();
  useScrollReveal();
  useParallax();

  return (
    <>
      <a className="skip-link" href="#main">
        {t('skip')}
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
