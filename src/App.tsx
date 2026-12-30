import BackToTop from '@/components/BackToTop';
import CustomCursor from '@/components/CustomCursor';
import Loader from '@/components/Loader';
import Navbar from '@/components/Navbar';
import ScrollProgress from '@/components/ScrollProgress';
import About from '@/components/sections/About';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Hero from '@/components/sections/Hero';
import Journey from '@/components/sections/Journey';
import Projects from '@/components/sections/Projects';
import Skills from '@/components/sections/Skills';
import TerminalSection from '@/components/sections/TerminalSection';

export default function App() {
  return (
    <>
      <Loader />
      {/* <CustomCursor /> */}
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <TerminalSection />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
