import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t border-gray-900/60 bg-gray-950 py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Left column: Branding */}
        <div className="text-center md:text-left space-y-2">
          <a href="#home" className="text-lg font-bold tracking-tight text-white hover:text-cyan-400 transition-colors">
            Saurabh Kumar Singh
          </a>
          <p className="text-xs text-gray-500 font-mono">
            Java Developer | Spring Boot | Python | Backend Development
          </p>
        </div>
        
        {/* Middle column: Quick Links */}
        <div className="flex flex-wrap justify-center gap-6 text-xs font-mono text-gray-550 text-gray-500">
          <a href="#home" className="hover:text-cyan-400 transition-colors">Home</a>
          <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
          <a href="#skills" className="hover:text-cyan-400 transition-colors">Skills</a>
          <a href="#experience" className="hover:text-cyan-400 transition-colors">Experience</a>
          <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
          <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
        </div>
        
        {/* Right column: Copyright */}
        <div className="text-center md:text-right space-y-1">
          <p className="text-xs text-gray-500 font-mono">
            &copy; {new Date().getFullYear()} Saurabh Kumar Singh. All rights reserved.
          </p>
          <p className="text-[9px] text-gray-600 font-mono">
            Built for Recruiter Matchmaking.
          </p>
        </div>

      </div>
    </footer>
  );
}
