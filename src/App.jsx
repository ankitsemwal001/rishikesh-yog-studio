import { MotionConfig } from 'framer-motion';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Schedule from './components/Schedule';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import CtaStrip from './components/CtaStrip';
import Footer from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <Schedule />
        <Gallery />
        <Testimonials />
        <Contact />
        <CtaStrip />
      </main>
      <Footer />
    </MotionConfig>
  );
}
