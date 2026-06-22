import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Skills() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Tech' },
    { id: 'languages', label: 'Languages' },
    { id: 'backend', label: 'Backend & API' },
    { id: 'python-ai', label: 'Python & AI Automation' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'tools', label: 'Databases & Tools' },
  ];

  const skillList = [
    // Languages
    { name: 'Java', category: 'languages', iconClass: 'fa-brands fa-java', badgeClass: 'badge-java' },
    { name: 'Python', category: 'languages', iconClass: 'fa-brands fa-python', badgeClass: 'badge-python' },
    { name: 'SQL', category: 'languages', iconClass: 'fa-solid fa-database', badgeClass: 'badge-mysql' },
    { name: 'JavaScript', category: 'languages', iconClass: 'fa-brands fa-js', badgeClass: 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' },
    { name: 'HTML5', category: 'languages', iconClass: 'fa-brands fa-html5', badgeClass: 'bg-orange-500/10 text-orange-550 border border-orange-500/20' },
    { name: 'CSS3', category: 'languages', iconClass: 'fa-brands fa-css3-alt', badgeClass: 'bg-blue-500/10 text-blue-400 border border-blue-500/20' },

    // Backend
    { name: 'Spring Boot', category: 'backend', iconClass: 'fa-solid fa-leaf', badgeClass: 'badge-spring' },
    { name: 'Spring Framework', category: 'backend', iconClass: 'fa-solid fa-code-branch', badgeClass: 'badge-spring' },
    { name: 'REST APIs', category: 'backend', iconClass: 'fa-solid fa-cloud-arrow-down', badgeClass: 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' },
    { name: 'JWT Authentication', category: 'backend', iconClass: 'fa-solid fa-key', badgeClass: 'bg-purple-500/10 text-purple-400 border border-purple-500/20' },
    { name: 'CRUD Operations', category: 'backend', iconClass: 'fa-solid fa-arrows-spin', badgeClass: 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' },
    { name: 'Backend Development', category: 'backend', iconClass: 'fa-solid fa-gears', badgeClass: 'bg-teal-500/10 text-teal-400 border border-teal-500/20' },
    { name: 'API Integration', category: 'backend', iconClass: 'fa-solid fa-link', badgeClass: 'bg-sky-500/10 text-sky-400 border border-sky-500/20' },

    // Python & AI Automation
    { name: 'Python App Dev', category: 'python-ai', iconClass: 'fa-brands fa-python', badgeClass: 'badge-python' },
    { name: 'Python Scripting', category: 'python-ai', iconClass: 'fa-solid fa-terminal', badgeClass: 'badge-python' },
    { name: 'OOP in Python', category: 'python-ai', iconClass: 'fa-solid fa-cube', badgeClass: 'badge-python' },
    { name: 'File & Task Automation', category: 'python-ai', iconClass: 'fa-solid fa-robot', badgeClass: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' },
    { name: 'Python API Integration', category: 'python-ai', iconClass: 'fa-solid fa-circle-nodes', badgeClass: 'badge-python' },
    { name: 'OpenCV (Vision)', category: 'python-ai', iconClass: 'fa-solid fa-eye', badgeClass: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' },
    { name: 'AI API Integration', category: 'python-ai', iconClass: 'fa-solid fa-brain', badgeClass: 'bg-pink-500/10 text-pink-400 border border-pink-500/20' },
    { name: 'Document Automation', category: 'python-ai', iconClass: 'fa-solid fa-file-invoice', badgeClass: 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' },
    { name: 'Image Processing', category: 'python-ai', iconClass: 'fa-solid fa-image', badgeClass: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' },
    { name: 'Data Handling Logic', category: 'python-ai', iconClass: 'fa-solid fa-calculator', badgeClass: 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' },

    // Frontend
    { name: 'React.js', category: 'frontend', iconClass: 'fa-brands fa-react', badgeClass: 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' },
    { name: 'Node.js', category: 'frontend', iconClass: 'fa-brands fa-node-js', badgeClass: 'bg-green-500/10 text-green-400 border border-green-500/20' },
    { name: 'Responsive UI Design', category: 'frontend', iconClass: 'fa-solid fa-mobile-screen-button', badgeClass: 'bg-sky-500/10 text-sky-400 border border-sky-500/20' },

    // Databases & Tools
    { name: 'MySQL', category: 'tools', iconClass: 'fa-solid fa-server', badgeClass: 'badge-mysql' },
    { name: 'GitHub', category: 'tools', iconClass: 'fa-brands fa-github', badgeClass: 'bg-gray-500/10 text-gray-200 border border-gray-500/20' },
    { name: 'Postman', category: 'tools', iconClass: 'fa-solid fa-envelope-open-text', badgeClass: 'bg-orange-500/10 text-orange-400 border border-orange-500/20' },
    { name: 'AI Productivity Tools', category: 'tools', iconClass: 'fa-solid fa-wand-magic-sparkles', badgeClass: 'bg-purple-500/10 text-purple-400 border border-purple-500/20' },
  ];

  const coreConcepts = [
    "Object-Oriented Programming (OOP)",
    "Database Schema Design",
    "Authentication & Authorization",
    "API Design Fundamentals",
    "Scalable Backend Architecture",
    "Problem Solving & Logic Building",
    "Clean Code Practices"
  ];

  // Filtering Logic
  const filteredSkills = skillList.filter(skill => {
    const matchesCategory = activeCategory === 'all' || skill.category === activeCategory;
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="skills" className="py-20 md:py-28 border-t border-gray-900/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-cyan-500 font-mono text-sm tracking-widest uppercase block mb-2">// 02. What I work with</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">Skills & Tech Stack</h2>
          <div className="h-1 w-20 bg-cyan-500 mt-4 rounded-full mx-auto"></div>
        </motion.div>

        {/* Live Filter Controls */}
        <div className="max-w-3xl mx-auto mb-10 space-y-4">
          
          {/* Search bar */}
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
              <i className="fa-solid fa-magnifying-glass"></i>
            </span>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Type to filter skills (e.g. Java, Python, REST, OpenCV)..." 
              className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-900/60 border border-gray-800 text-white placeholder-gray-550 glow-input focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors text-sm sm:text-base font-sans"
            />
          </div>

          {/* Category tabs */}
          <div className="flex flex-wrap justify-center gap-2 pt-2 text-xs sm:text-sm">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-1.5 rounded-full border transition-all font-medium ${activeCategory === cat.id ? 'border-cyan-500/30 bg-cyan-500/10 text-cyan-400' : 'border-gray-800 text-gray-400 hover:border-gray-700 hover:text-gray-200'}`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <motion.div 
          layout 
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
        >
          <AnimatePresence>
            {filteredSkills.map((skill, index) => (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                className="skill-badge-card glass-panel p-4 rounded-xl border border-gray-800 flex items-center space-x-3 transition-all duration-300 hover:border-cyan-500/30 hover:shadow-md hover:shadow-cyan-500/5 group"
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold flex-shrink-0 transition-transform duration-300 group-hover:scale-110 ${skill.badgeClass}`}>
                  <i className={skill.iconClass}></i>
                </div>
                <div className="flex flex-col overflow-hidden">
                  <span className="text-sm font-bold text-white truncate">{skill.name}</span>
                  <span className="text-[10px] text-gray-500 font-mono capitalize">{skill.category === 'python-ai' ? 'Python & AI' : skill.category}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredSkills.length === 0 && (
          <div className="text-center py-12 text-gray-500 font-mono text-sm">
            No matching skills found. Try searching another term.
          </div>
        )}
        
        {/* Core Concepts Sub-section */}
        <motion.div 
          className="mt-16 pt-8 border-t border-gray-900/50"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-center text-base font-mono text-cyan-400 mb-8 uppercase tracking-wider">Core Software Engineering Concepts</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {coreConcepts.map((concept, index) => (
              <span 
                key={index}
                className="px-4 py-2 rounded-lg bg-gray-900/40 border border-gray-800 text-gray-300 text-xs sm:text-sm font-mono hover:border-cyan-500/20 transition-all hover:text-white"
              >
                {concept}
              </span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
