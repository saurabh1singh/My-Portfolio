import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import WhyHireMe from './components/WhyHireMe';
import Education from './components/Education';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [showScrollBtn, setShowScrollBtn] = useState(false);

  // Scroll visibility for Back-to-Top button
  useEffect(() => {
    const checkScroll = () => {
      if (window.scrollY > 500) {
        setShowScrollBtn(true);
      } else {
        setShowScrollBtn(false);
      }
    };
    window.addEventListener('scroll', checkScroll);
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setShowToast(true);

    // Auto-close after 5 seconds
    setTimeout(() => {
      setShowToast(false);
    }, 5000);
  };

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="text-gray-100 relative overflow-x-hidden min-h-screen">
      {/* Animated Radial Background Mesh */}
      <div className="bg-mesh"></div>

      {/* Navigation Bar */}
      <Navbar />

      {/* Main Sections */}
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <WhyHireMe />
      <Education />
      <Resume />
      <Contact onShowToast={triggerToast} />
      <Footer />

      {/* Floating Success Toast Notification */}
      <div 
        className={`fixed bottom-6 right-6 z-50 glass-panel border border-emerald-500/30 p-4 rounded-xl shadow-2xl flex items-start gap-3 w-80 sm:w-96 transition-all duration-300 ${
          showToast ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'
        }`}
      >
        <span className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5">
          <i className="fa-solid fa-circle-check text-lg"></i>
        </span>
        <div className="flex-grow space-y-1 text-left">
          <h4 className="text-xs font-bold text-white font-mono uppercase tracking-wide">Delivery Success</h4>
          <p className="text-xs text-gray-400 leading-relaxed">{toastMessage}</p>
        </div>
        <button 
          onClick={() => setShowToast(false)}
          className="text-gray-500 hover:text-gray-300 focus:outline-none flex-shrink-0"
        >
          <i className="fa-solid fa-xmark text-sm"></i>
        </button>
      </div>

      {/* Scroll to Top Button */}
      <button 
        onClick={handleScrollToTop}
        className={`fixed bottom-6 left-6 z-40 w-10 h-10 rounded-lg glass-panel border border-cyan-500/30 flex items-center justify-center text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-500/60 shadow-xl transition-all duration-300 ${
          showScrollBtn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        aria-label="Scroll to top"
      >
        <i className="fa-solid fa-arrow-up"></i>
      </button>
    </div>
  );
}
