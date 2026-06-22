import React from 'react';
import { motion } from 'framer-motion';

export default function Resume() {
  return (
    <section id="resume" className="py-20 md:py-28 border-t border-gray-900/60 bg-gray-950/10 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Box wrapper with glow */}
        <motion.div 
          className="glass-panel rounded-2xl border border-cyan-500/25 p-8 sm:p-12 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center gap-8"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          {/* Ambient background blur circles */}
          <div className="absolute -right-16 -top-16 w-48 h-48 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none"></div>

          {/* Left Text details */}
          <div className="space-y-4 text-center md:text-left md:w-3/5">
            <span className="text-cyan-505 text-cyan-405 font-mono text-xs uppercase tracking-widest block font-bold">// CURRICULUM VITAE</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-display">
              Looking for a detailed summary?
            </h2>
            <p className="text-sm text-gray-405 text-gray-400 leading-relaxed">
              Download my latest resume to explore my full academic background, projects, internship details, and technical skill descriptions in a single-page printable PDF format.
            </p>
            <div className="pt-2">
              <a 
                href="docs/Saurabh_Kumar_Singh_Resume.pdf" 
                download
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium shadow-md shadow-cyan-600/25 transition-all transform hover:-translate-y-0.5"
              >
                <i className="fa-solid fa-file-arrow-down text-lg"></i> Download Resume PDF
              </a>
            </div>
          </div>

          {/* Right Visual preview card */}
          <div className="md:w-2/5 w-full flex justify-center">
            <motion.div 
              className="w-64 h-80 rounded-xl bg-gray-900 border border-gray-800 p-4 shadow-2xl relative flex flex-col justify-between font-mono text-[10px] text-gray-550 select-none pointer-events-none"
              whileHover={{ rotate: 0, scale: 1.05 }}
              initial={{ rotate: 3 }}
              transition={{ duration: 0.3 }}
            >
              <div className="space-y-3">
                {/* Header */}
                <div className="border-b border-gray-800 pb-2">
                  <p className="text-white font-bold text-xs uppercase tracking-wide">Saurabh Kumar Singh</p>
                  <p className="text-[8px] text-cyan-400 font-semibold mt-0.5">Java & Python Backend Developer</p>
                </div>
                
                {/* Education section mockup */}
                <div className="space-y-1.5">
                  <p className="text-white font-bold text-[9px] uppercase tracking-wider">Education</p>
                  <p className="text-gray-400">JIS College of Engg. (B.Tech IT - 2025)</p>
                </div>
                {/* Experience section mockup */}
                <div className="space-y-1.5">
                  <p className="text-white font-bold text-[9px] uppercase tracking-wider">Experience</p>
                  <p className="text-gray-400">Full-Stack Intern, QSpider Noida (2025)</p>
                </div>
                {/* Skills section mockup */}
                <div className="space-y-1.5">
                  <p className="text-white font-bold text-[9px] uppercase tracking-wider">Core Skills</p>
                  <p className="text-gray-400">Java, Spring Boot, Python, MySQL, REST APIs</p>
                </div>
              </div>
              <div className="text-[8px] text-center border-t border-gray-800 pt-2 text-cyan-600/70">
                Saurabh_Kumar_Singh_Resume.pdf
              </div>
            </motion.div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
