import React from 'react';
import { motion } from 'framer-motion';

export default function Education() {
  const educationList = [
    {
      degree: "B.Tech, Information Technology",
      institution: "JIS College of Engineering",
      location: "Kalyani, West Bengal",
      dateRange: "2021 - 2025",
      iconClass: "fa-solid fa-graduation-cap text-cyan-500",
      borderGlow: "border-cyan-500/10 hover:border-cyan-500/30",
      highlight: true
    },
    {
      degree: "Senior Secondary (XII - Science)",
      institution: "R.N. College",
      location: "Hajipur, Bihar | BSEB Board",
      dateRange: "2019 - 2021",
      score: "Score: 64.0%",
      iconClass: "fa-solid fa-school text-gray-500",
      borderGlow: "border-gray-800 hover:border-gray-700",
      highlight: false
    },
    {
      degree: "Secondary Education (X)",
      institution: "Shiksha Niketan",
      location: "Hajipur, Bihar | CBSE Board",
      dateRange: "2017 - 2019",
      score: "Score: 51.0%",
      iconClass: "fa-solid fa-school text-gray-500",
      borderGlow: "border-gray-800 hover:border-gray-700",
      highlight: false
    }
  ];

  return (
    <section className="py-20 md:py-28 border-t border-gray-900/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-cyan-500 font-mono text-sm tracking-widest uppercase block mb-2">// 06. Academic background</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">Education</h2>
          <div className="h-1 w-20 bg-cyan-500 mt-4 rounded-full mx-auto"></div>
        </motion.div>

        {/* Education Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto w-full">
          {educationList.map((edu, index) => (
            <motion.div
              key={index}
              className={`glass-panel p-6 rounded-xl border flex flex-col justify-between h-56 shadow-lg transition-all duration-300 ${edu.borderGlow}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="space-y-3">
                <div className={`text-xl ${edu.highlight ? 'text-cyan-400' : 'text-gray-400'}`}>
                  <i className={edu.iconClass}></i>
                </div>
                <h3 className="text-base font-bold text-white font-display">{edu.degree}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  {edu.institution}<br />
                  <span className="text-gray-500">{edu.location}</span>
                </p>
              </div>
              
              <div className="flex items-center justify-between mt-4">
                <span className={`text-[11px] font-mono uppercase font-bold ${
                  edu.highlight ? 'text-cyan-500' : 'text-gray-500'
                }`}>
                  {edu.dateRange}
                </span>
                {edu.score && (
                  <span className="text-xs font-mono text-gray-400">{edu.score}</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
