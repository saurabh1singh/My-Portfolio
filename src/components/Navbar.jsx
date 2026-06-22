import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Resume', href: '#resume', id: 'resume' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Background styling on scroll
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Scrollspy logic
      const sections = document.querySelectorAll('section');
      let currentSection = 'home';
      
      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
          currentSection = section.getAttribute('id') || 'home';
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled ? 'glass-panel py-3 shadow-lg' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center space-x-2 text-xl sm:text-2xl font-bold tracking-tight text-white hover:text-cyan-400 transition-colors">
            <span className="text-cyan-500 font-display">&lt;</span>
            <span className="font-display">Saurabh</span>
            <span className="text-cyan-500 font-display">/&gt;</span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`nav-link text-sm font-medium transition-colors hover:text-cyan-400 ${activeSection === link.id ? 'active-nav text-cyan-400 font-semibold' : 'text-gray-300'}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA Button */}
          <div className="hidden md:flex items-center">
            <a
              href="docs/Saurabh_Kumar_Singh_Resume.pdf"
              download
              className="relative inline-flex items-center justify-center p-0.5 mb-2 mr-2 overflow-hidden text-xs sm:text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-cyan-500 to-blue-500 group-hover:from-cyan-500 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-cyan-850 transition-all duration-300"
            >
              <span className="relative px-4 py-2 transition-all ease-in duration-75 bg-gray-950 rounded-md group-hover:bg-opacity-0">
                <i className="fa-solid fa-file-arrow-down mr-2 text-cyan-400 group-hover:text-white transition-colors"></i>Download Resume
              </span>
            </a>
          </div>

          {/* Mobile Menu Hamburger Button */}
          <div className="flex md:hidden">
            <button
              onClick={toggleMobileMenu}
              type="button"
              className="text-gray-400 hover:text-white focus:outline-none p-2"
              aria-label="Toggle menu"
            >
              <div className="space-y-1.5 w-6">
                <span className={`block h-0.5 w-full bg-gray-300 transition-transform duration-300 ${mobileMenuOpen ? 'transform rotate-45 translate-y-2' : ''}`}></span>
                <span className={`block h-0.5 w-full bg-gray-300 transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                <span className={`block h-0.5 w-full bg-gray-300 transition-transform duration-300 ${mobileMenuOpen ? 'transform -rotate-45 -translate-y-2' : ''}`}></span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-y-0 right-0 z-40 w-64 bg-gray-950/95 border-l border-gray-800 backdrop-blur-lg transform transition-transform duration-300 ease-in-out md:hidden flex flex-col pt-24 px-6 space-y-6 ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={link.href}
            onClick={handleLinkClick}
            className={`text-lg font-medium transition-colors hover:text-cyan-400 ${activeSection === link.id ? 'text-cyan-400 font-semibold' : 'text-gray-300'}`}
          >
            {link.label}
          </a>
        ))}
        
        <a
          href="docs/Saurabh_Kumar_Singh_Resume.pdf"
          download
          onClick={handleLinkClick}
          className="w-full text-center py-2.5 px-4 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium text-sm transition-colors flex items-center justify-center gap-2"
        >
          <i className="fa-solid fa-file-arrow-down"></i> Download Resume
        </a>
      </div>
    </nav>
  );
}
