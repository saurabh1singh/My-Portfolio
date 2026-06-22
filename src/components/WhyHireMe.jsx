import React from 'react';
import { motion } from 'framer-motion';

export default function WhyHireMe() {
  const cards = [
    {
      iconClass: "fa-solid fa-code",
      title: "Strong Java & Spring Boot Core",
      desc: "Deep knowledge of MVC architecture, REST API design, secure JWT configurations, database mapping, and API endpoints testing."
    },
    {
      iconClass: "fa-brands fa-python",
      title: "Python Automation & AI",
      desc: "Proficient in Python scripting, file handling automation, image processing with OpenCV, and integrating external AI models."
    },
    {
      iconClass: "fa-solid fa-database",
      title: "Database Integration",
      desc: "Experienced with relational database design (MySQL), complex SQL query structure, table indexing, and database connection mapping."
    },
    {
      iconClass: "fa-brands fa-react",
      title: "Full-Stack Understanding",
      desc: "Capable of building responsive frontend user interfaces in React.js and linking them with backend API controllers."
    },
    {
      iconClass: "fa-solid fa-brain",
      title: "Logical Problem Solver",
      desc: "Quick learner who applies analytical OOP design patterns and algorithms to build clean, maintainable backend services."
    },
    {
      iconClass: "fa-solid fa-terminal",
      title: "Clean Code & AI Efficiency",
      desc: "Combines code formatting standards with AI tools like Gemini and GitHub Copilot to optimize coding workflows and project testing."
    }
  ];

  return (
    <section id="strengths" className="py-20 md:py-28 border-t border-gray-900/60 bg-gray-950/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-cyan-500 font-mono text-sm tracking-widest uppercase block mb-2">// 05. Core Competencies</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">Why Hire Me</h2>
          <div className="h-1 w-20 bg-cyan-500 mt-4 rounded-full mx-auto"></div>
        </motion.div>

        {/* Strengths Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              className="glass-panel p-6 rounded-xl border border-gray-800 hover:border-cyan-500/20 transition-colors duration-300 flex gap-4 hover:shadow-xl hover:shadow-cyan-500/5 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <div className="flex-shrink-0 text-cyan-400 text-2xl mt-1 transition-transform duration-300 group-hover:scale-110">
                <i className={card.iconClass}></i>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-white font-display group-hover:text-cyan-400 transition-colors">
                  {card.title}
                </h3>
                <p className="text-xs text-gray-455 text-gray-400 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
