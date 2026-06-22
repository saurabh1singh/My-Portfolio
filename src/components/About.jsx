import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  const points = [
    "Java & Spring Boot Backend Development",
    "Python, OpenCV, & AI API Integrations",
    "RESTful API Design & JWT Authentication",
    "MySQL Database Query & Schema Design",
  ];

  return (
    <section id="about" className="py-20 md:py-28 relative border-t border-gray-900/60 bg-gray-950/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          className="text-center md:text-left mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-cyan-500 font-mono text-sm tracking-widest uppercase block mb-2">// 01. Get to know me</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">About Me</h2>
          <div className="h-1 w-20 bg-cyan-500 mt-4 rounded-full mx-auto md:mx-0"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Text Block */}
          <motion.div 
            className="lg:col-span-7 space-y-6 text-gray-400"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-2xl font-bold text-white font-display">
              Bridging backend architectures and smart automated pipelines.
            </h3>
            <p className="leading-relaxed">
              I am a focused B.Tech graduate in Information Technology from <span className="text-cyan-400 font-medium">JIS College of Engineering</span>. Over the past year, I have focused on refining my backend coding skills in <span className="text-gray-200 font-semibold">Java</span> and <span class="text-gray-200 font-semibold">Python</span>. My hands-on projects cover building APIs using <span className="text-gray-200 font-semibold">Spring Boot</span>, managing database schema configurations with <span className="text-gray-200 font-semibold">MySQL</span>, and deploying custom scripts using <span className="text-gray-200 font-semibold">OpenCV</span> for document verification automation.
            </p>
            <p className="leading-relaxed">
              I recently completed a Full-Stack developer training internship at <span className="text-cyan-400 font-medium">QSpiders Noida</span>, where I focused on linking MVC structures, REST API architectures, and JDBC drivers with responsive React.js UI systems. I enjoy structuring complex database queries, maintaining secure JWT user credentials, and integrating AI helpers into my local developer environment to optimize execution speed.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-sm font-mono text-gray-300">
              {points.map((point, index) => (
                <div key={index} className="flex items-center gap-2.5">
                  <i className="fa-solid fa-chevron-right text-cyan-500 text-xs"></i>
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Metrics Grid */}
          <motion.div 
            className="lg:col-span-5 grid grid-cols-2 gap-4 w-full"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-panel p-6 rounded-xl border border-gray-800 text-center flex flex-col justify-center items-center shadow-lg hover:border-cyan-500/20 transition-all">
              <i className="fa-solid fa-briefcase text-cyan-500 text-3xl mb-3"></i>
              <span className="text-3xl font-extrabold text-white font-display">1+</span>
              <span className="text-xs text-gray-500 mt-1 uppercase tracking-widest font-mono">Years Exposure</span>
            </div>

            <div className="glass-panel p-6 rounded-xl border border-gray-800 text-center flex flex-col justify-center items-center shadow-lg hover:border-cyan-500/20 transition-all">
              <i className="fa-solid fa-circle-check text-cyan-500 text-3xl mb-3"></i>
              <span className="text-3xl font-extrabold text-white font-display">5+</span>
              <span className="text-xs text-gray-500 mt-1 uppercase tracking-widest font-mono">Projects Done</span>
            </div>

            <div className="glass-panel p-6 rounded-xl border border-gray-800 text-center flex flex-col justify-center items-center shadow-lg col-span-2 hover:border-cyan-500/20 transition-all">
              <i className="fa-solid fa-bolt text-cyan-500 text-3xl mb-3 animate-bounce"></i>
              <span className="text-lg font-bold text-white font-display">Job Ready Profile</span>
              <span className="text-xs text-gray-500 mt-1 uppercase tracking-widest font-mono">Java + Spring + Python Backend</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
