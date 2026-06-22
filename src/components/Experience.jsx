import React from 'react';
import { motion } from 'framer-motion';

export default function Experience() {
  const experiences = [
    {
      role: "Full-Stack Developer Intern",
      company: "QSpiders | Noida, India",
      dateRange: "09/2025 – Present",
      isHighlight: true,
      points: [
        "Received hands-on training in Core Java, Spring Framework, SQL database schema architecture, and MVC structures.",
        "Built responsive front-end interfaces using React.js and integrated them with application routing.",
        "Developed and integrated backend systems using Spring Framework, JDBC drivers, and RESTful APIs.",
        "Created modules for backend query logics, HTTP validations, and secure controller routing.",
        "Used AI productivity tools like Gemini and GitHub Copilot to improve technical documentation, script optimizations, and unit testing workflows."
      ]
    },
    {
      role: "Cloud Virtual Intern",
      company: "All India Council For Technical Education (AICTE)",
      dateRange: "01/2024 – 03/2024",
      isHighlight: false,
      points: [
        "Gained hands-on exposure to cloud architecture basics, virtualization setups, VM configurations, and routing policies.",
        "Completed simulated problem sets and tasks mapping to daily routines of systems engineers in large-scale enterprise environments."
      ]
    },
    {
      role: "AI-ML Virtual Intern",
      company: "All India Council For Technical Education (AICTE)",
      dateRange: "09/2023 – 11/2023",
      isHighlight: false,
      points: [
        "Analyzed datasets and worked on data pre-processing, feature engineering, and data cleanup pipelines.",
        "Practiced building basic machine learning and regression models in Python under mentor guidance."
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 md:py-28 border-t border-gray-900/60 bg-gray-950/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-cyan-500 font-mono text-sm tracking-widest uppercase block mb-2">// 03. Professional History</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">Internship Experience</h2>
          <div className="h-1 w-20 bg-cyan-500 mt-4 rounded-full mx-auto"></div>
        </motion.div>

        {/* Timeline container */}
        <div className="relative max-w-4xl mx-auto border-l-2 border-gray-800 pl-6 sm:pl-8 space-y-12">
          
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              className="relative"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Timeline Marker Dot */}
              <span className={`absolute -left-[33px] sm:-left-[41px] top-1.5 flex h-4 w-4 rounded-full border-4 border-gray-950 shadow-md ${
                exp.isHighlight 
                  ? 'bg-cyan-500 shadow-cyan-500/50 scale-110' 
                  : 'bg-cyan-900 shadow-none'
              }`}></span>
              
              {/* Timeline Card */}
              <div className={`glass-panel p-6 rounded-xl border transition-all ${
                exp.isHighlight 
                  ? 'border-cyan-500/10 glow-card-cyan hover:border-cyan-500/20' 
                  : 'border-gray-800 hover:border-gray-700/50'
              }`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white font-display">{exp.role}</h3>
                    <p className={`font-mono text-sm ${exp.isHighlight ? 'text-cyan-400' : 'text-gray-400'}`}>{exp.company}</p>
                  </div>
                  <span className={`self-start sm:self-center px-3 py-1 rounded bg-gray-900 text-xs font-mono font-bold border border-gray-800 ${
                    exp.isHighlight ? 'text-cyan-400' : 'text-gray-500'
                  }`}>
                    {exp.dateRange}
                  </span>
                </div>
                
                <ul className="space-y-3 text-sm text-gray-400 leading-relaxed list-none pl-0">
                  {exp.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <i className={`fa-solid mt-1 text-xs flex-shrink-0 ${
                        exp.isHighlight ? 'fa-code text-cyan-500' : 'fa-chevron-right text-gray-600'
                      }`}></i>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}
