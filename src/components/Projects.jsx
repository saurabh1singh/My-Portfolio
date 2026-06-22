import React from 'react';
import { motion } from 'framer-motion';

export default function Projects() {
  const projects = [
    {
      title: "E-Commerce Backend System",
      category: "Backend API Service",
      description: "Developed a robust and scalable backend system simulating a high-throughput e-commerce platform with secure customer ordering flows.",
      techStack: ["Java", "Spring Boot", "MySQL", "JWT Auth", "REST APIs"],
      features: [
        "Secured critical customer endpoints using JWT state authentication and authorization roles.",
        "Engineered RESTful modules for catalogs, shopping carts, and order processing workflows.",
        "Optimized query performance and execution speeds through structured database table index configurations."
      ],
      githubUrl: "https://github.com/Saurabh280604",
      tagClass: "badge-java"
    },
    {
      title: "AI Smart Document Verification System",
      category: "Computer Vision & AI",
      description: "Engineered an intelligent automation workflow that leverages computer vision to automatically verify candidate document profiles.",
      techStack: ["Python", "OpenCV", "AI APIs", "Script Automation", "Image Proc."],
      features: [
        "Implemented face detection, document alignment, and image quality checks using OpenCV.",
        "Integrated AI API systems to scan and compare image texts for content validation.",
        "Automated manual verification checks, dramatically accelerating validation times and reducing human error."
      ],
      githubUrl: "https://github.com/Saurabh280604",
      tagClass: "badge-python",
      isPremiumHighlight: true
    },
    {
      title: "URL Shortener with Analytics",
      category: "Redirection Microservice",
      description: "Designed a click-tracking link redirection service similar to Bitly, complete with detailed usage metrics and headers analysis.",
      techStack: ["Java", "Spring Boot", "MySQL", "Core Logic", "Query Design"],
      features: [
        "Built unique short hashing algorithms mapping requested links to lightweight redirection pathways.",
        "Logged click analytics, timestamps, client referral agents, and geographical indicators.",
        "Maintained redirect latency speeds below 50ms utilizing query indexing models."
      ],
      githubUrl: "https://github.com/Saurabh280604",
      tagClass: "badge-mysql"
    }
  ];

  return (
    <section id="projects" className="py-20 md:py-28 border-t border-gray-900/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-cyan-500 font-mono text-sm tracking-widest uppercase block mb-2">// 04. What I've built</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">Featured Projects</h2>
          <div className="h-1 w-20 bg-cyan-500 mt-4 rounded-full mx-auto"></div>
        </motion.div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className={`glass-panel rounded-xl overflow-hidden flex flex-col justify-between glass-panel-hover border hover:shadow-2xl transition-all duration-300 ${
                project.isPremiumHighlight 
                  ? 'border-cyan-500/25 shadow-cyan-500/5 shadow-xl hover:border-cyan-500/40' 
                  : 'border-gray-800 hover:border-cyan-500/20'
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="p-6 space-y-4">
                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 text-[10px] font-mono font-bold tracking-wider">
                  {project.techStack.map((tech, idx) => {
                    let badgeColor = project.tagClass;
                    // customize badge color for non-standard tags
                    if (tech === "JWT Auth") badgeColor = "bg-purple-500/10 text-purple-400 border border-purple-500/20";
                    if (tech === "REST APIs") badgeColor = "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20";
                    if (tech === "OpenCV") badgeColor = "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";
                    if (tech === "AI APIs") badgeColor = "bg-pink-500/10 text-pink-400 border border-pink-500/20";
                    if (tech === "Script Automation") badgeColor = "bg-blue-500/10 text-blue-400 border border-blue-500/20";
                    return (
                      <span key={idx} className={`px-2 py-0.5 rounded ${badgeColor}`}>
                        {tech}
                      </span>
                    );
                  })}
                </div>
                
                {/* Title */}
                <div>
                  <span className="text-[10px] font-mono text-cyan-450 uppercase tracking-widest block mb-1">{project.category}</span>
                  <h3 className="text-xl font-bold text-white font-display hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                </div>

                <p className="text-sm text-gray-400 leading-relaxed">
                  {project.description}
                </p>
                
                {/* Bullet Points */}
                <ul className="space-y-2 text-xs text-gray-400 list-none pl-0 pt-2">
                  {project.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <i className="fa-solid fa-angle-right text-cyan-500 mt-0.5 flex-shrink-0"></i>
                      <span>{ptClean(feat)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer Code Link */}
              <div className="px-6 py-4 border-t border-gray-900 bg-gray-950/40 flex justify-between items-center text-xs">
                <a 
                  href={project.githubUrl} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-gray-400 hover:text-cyan-400 transition-colors font-mono font-medium"
                >
                  <i className="fa-brands fa-github text-sm"></i> Source Code
                </a>
                <span className="text-[10px] text-gray-600 font-mono">GitHub Repo</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

// Simple cleaner helper
function ptClean(str) {
  return str;
}
