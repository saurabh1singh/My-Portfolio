import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Hero() {
  // Roles for the typing animation
  const roles = [
    "Java Developer",
    "Spring Boot Developer",
    "Python Developer",
    "Backend Developer",
    "Full-Stack Developer"
  ];

  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentText, setCurrentText] = useState('');
  const [activeTab, setActiveTab] = useState('java');

  // Typing effect
  useEffect(() => {
    let timer;
    const currentFullRole = roles[roleIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(currentFullRole.substring(0, charIndex - 1));
        setCharIndex(prev => prev - 1);
      }, 40);
    } else {
      timer = setTimeout(() => {
        setCurrentText(currentFullRole.substring(0, charIndex + 1));
        setCharIndex(prev => prev + 1);
      }, 90);
    }

    if (!isDeleting && charIndex === currentFullRole.length) {
      timer = setTimeout(() => setIsDeleting(true), 1500); // Wait at full word
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setRoleIndex(prev => (prev + 1) % roles.length);
      timer = setTimeout(() => {}, 400); // Wait before next word
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <section id="home" className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 md:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Headline and Info */}
        <motion.div 
          className="lg:col-span-6 flex flex-col space-y-6 md:space-y-8 text-left z-10"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Job status badge */}
          <div className="inline-flex items-center self-start px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 shadow-sm animate-pulse">
            <span className="h-2 w-2 mr-2 rounded-full bg-emerald-500"></span>
            Available for Software Developer Roles
          </div>

          <div className="space-y-4">
            <p className="text-cyan-400 font-mono text-sm sm:text-base font-semibold tracking-wide">Hi, my name is</p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight font-display">
              Saurabh Kumar Singh
            </h1>
            
            {/* Dynamic Typing Header */}
            <div className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-300 font-display flex items-center h-10">
              <span className="mr-2 text-cyan-500"><i className="fa-solid fa-angles-right"></i></span>
              <span className="text-cyan-400 typing-cursor">{currentText}</span>
            </div>
          </div>

          <p className="text-gray-400 text-base sm:text-lg max-w-xl leading-relaxed">
            Java and Python Developer with hands-on experience building scalable backend applications using <span className="text-gray-200 font-semibold">Spring Boot</span>, <span className="text-gray-200 font-semibold">REST APIs</span>, <span className="text-gray-200 font-semibold">MySQL</span>, and automation-focused solutions. Skilled in backend development, authentication systems, API integration, database-driven applications, and practical software projects. Passionate about clean architecture, performance, and solving real-world problems through technology.
          </p>

          {/* Call to Actions */}
          <div className="flex flex-wrap gap-4 pt-2">
            <a 
              href="#projects" 
              className="px-6 py-3 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium shadow-lg shadow-cyan-600/20 hover:shadow-cyan-600/30 transition-all flex items-center gap-2 transform hover:-translate-y-0.5"
            >
              <i className="fa-solid fa-laptop-code"></i> View Projects
            </a>
            <a 
              href="docs/Saurabh_Kumar_Singh_Resume.pdf" 
              download
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-medium shadow-md transition-all flex items-center gap-2 transform hover:-translate-y-0.5"
            >
              <i className="fa-solid fa-download"></i> Download Resume
            </a>
            <a 
              href="#contact" 
              className="px-6 py-3 rounded-lg border border-gray-700 bg-gray-900/50 hover:bg-gray-800 text-gray-200 hover:text-white font-medium hover:border-gray-600 transition-all flex items-center gap-2 transform hover:-translate-y-0.5"
            >
              <i className="fa-solid fa-envelope"></i> Contact Me
            </a>
          </div>

          {/* Quick info badges */}
          <div className="flex flex-wrap items-center gap-6 pt-4 text-gray-500 font-mono text-xs sm:text-sm">
            <span className="flex items-center gap-2"><i className="fa-solid fa-location-dot text-cyan-500"></i> Noida, India</span>
            <span className="flex items-center gap-2"><i className="fa-solid fa-graduation-cap text-cyan-500"></i> B.Tech IT Graduate</span>
            <span className="flex items-center gap-2"><i className="fa-solid fa-code-commit text-cyan-500"></i> Java | Spring | Python</span>
          </div>
        </motion.div>

        {/* Right Column: Profile & IDE Window */}
        <motion.div 
          className="lg:col-span-6 flex flex-col xl:flex-row items-center justify-center gap-6 relative z-10 mt-8 lg:mt-0 w-full"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Tech dots backdrop */}
          <div className="absolute inset-0 tech-dot-grid w-full h-full opacity-20 pointer-events-none rounded-2xl"></div>

          {/* 1. Profile Picture Card */}
          <div className="relative w-64 h-[350px] rounded-2xl overflow-hidden glass-panel border border-cyan-500/20 p-2 flex flex-col justify-between flex-shrink-0 shadow-2xl">
            {/* Outer blur glow */}
            <div className="absolute -inset-1.5 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-2xl blur opacity-25 pointer-events-none"></div>

            <div className="relative w-full h-[85%] rounded-xl overflow-hidden">
              <img 
                src="assets/profile.jpg" 
                alt="Saurabh Kumar Singh" 
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent opacity-80"></div>
              
              {/* Overlapping Tech tags on image */}
              <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5">
                <span className="px-2 py-0.5 text-[9px] font-mono font-bold tracking-wider rounded bg-gray-950/80 border border-cyan-500/30 text-cyan-400">Java Developer</span>
                <span className="px-2 py-0.5 text-[9px] font-mono font-bold tracking-wider rounded bg-gray-950/80 border border-blue-500/30 text-blue-400">Spring Boot</span>
                <span className="px-2 py-0.5 text-[9px] font-mono font-bold tracking-wider rounded bg-gray-950/80 border border-yellow-500/30 text-yellow-400">Python</span>
              </div>
            </div>

            {/* Bottom active telemetry strip */}
            <div className="h-[13%] flex items-center justify-between px-2 text-[10px] font-mono text-gray-400">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-cyan-500 animate-ping"></span>
                <span>System Active</span>
              </div>
              <div className="text-right">
                <span className="text-cyan-400">STATUS:</span> Ready
              </div>
            </div>
          </div>

          {/* 2. Mock IDE Code Editor Window */}
          <div className="code-window w-full max-w-sm h-[350px] rounded-xl overflow-hidden flex flex-col border border-gray-800 shadow-2xl flex-grow font-mono text-xs text-gray-300">
            {/* Header / Title Bar */}
            <div className="code-header h-10 px-4 flex items-center justify-between flex-shrink-0 select-none">
              <div className="flex items-center space-x-1.5">
                <span className="code-dot bg-rose-500"></span>
                <span className="code-dot bg-amber-500"></span>
                <span className="code-dot bg-emerald-500"></span>
              </div>
              {/* Tabs */}
              <div className="flex space-x-1 h-full pt-2">
                <button 
                  onClick={() => setActiveTab('java')} 
                  className={`code-tab-btn px-3 flex items-center gap-1.5 text-[11px] font-medium border-b-0 h-full ${activeTab === 'java' ? 'active-tab' : 'inactive-tab'}`}
                >
                  <i className="fa-brands fa-java text-amber-500"></i> Saurabh.java
                </button>
                <button 
                  onClick={() => setActiveTab('python')} 
                  className={`code-tab-btn px-3 flex items-center gap-1.5 text-[11px] font-medium border-b-0 h-full ${activeTab === 'python' ? 'active-tab' : 'inactive-tab'}`}
                >
                  <i className="fa-brands fa-python text-blue-400"></i> verification.py
                </button>
              </div>
              <div className="text-gray-600 text-[10px] hidden sm:block">UTF-8</div>
            </div>

            {/* Code Content Container */}
            <div className="p-4 flex-grow overflow-y-auto code-scroll leading-relaxed text-[10.5px] relative">
              <AnimatePresence mode="wait">
                {activeTab === 'java' ? (
                  <motion.div 
                    key="java"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex"><span className="w-6 text-gray-600 select-none text-right pr-2 border-r border-gray-800 mr-2">1</span><span><span className="syntax-keyword">public class</span> <span className="syntax-class">SaurabhKumarSingh</span> &#123;</span></div>
                    <div className="flex"><span className="w-6 text-gray-600 select-none text-right pr-2 border-r border-gray-800 mr-2">2</span><span className="pl-3"><span className="syntax-keyword">public static void</span> <span className="syntax-name">main</span>(String[] args) &#123;</span></div>
                    <div className="flex"><span className="w-6 text-gray-600 select-none text-right pr-2 border-r border-gray-800 mr-2">3</span><span className="pl-6"><span className="syntax-class">Developer</span> self = <span className="syntax-keyword">new</span> <span class="syntax-class">Developer</span>();</span></div>
                    <div className="flex"><span className="w-6 text-gray-600 select-none text-right pr-2 border-r border-gray-800 mr-2">4</span><span className="pl-6">self.<span class="syntax-name">setName</span>(<span className="syntax-string">"Saurabh Kumar Singh"</span>);</span></div>
                    <div className="flex"><span className="w-6 text-gray-600 select-none text-right pr-2 border-r border-gray-800 mr-2">5</span><span className="pl-6">self.<span class="syntax-name">setCoreSkills</span>(<span className="syntax-keyword">new</span> String[] &#123;</span></div>
                    <div className="flex"><span className="w-6 text-gray-600 select-none text-right pr-2 border-r border-gray-800 mr-2">6</span><span className="pl-9"><span className="syntax-string">"Java"</span>, <span className="syntax-string">"Spring Boot"</span>, <span className="syntax-string">"Python"</span>, <span className="syntax-string">"SQL"</span></span></div>
                    <div className="flex"><span className="w-6 text-gray-600 select-none text-right pr-2 border-r border-gray-800 mr-2">7</span><span className="pl-6">&#125;);</span></div>
                    <div className="flex"><span className="w-6 text-gray-600 select-none text-right pr-2 border-r border-gray-800 mr-2">8</span><span className="pl-6">self.<span class="syntax-name">setFocus</span>(<span className="syntax-string">"Backend REST APIs"</span>);</span></div>
                    <div className="flex"><span className="w-6 text-gray-600 select-none text-right pr-2 border-r border-gray-800 mr-2">9</span><span className="pl-6">self.<span class="syntax-name">setInternship</span>(<span className="syntax-string">"QSpiders Noida"</span>);</span></div>
                    <div className="flex"><span className="w-6 text-gray-600 select-none text-right pr-2 border-r border-gray-800 mr-2">10</span><span className="pl-6">self.<span class="syntax-name">setStatus</span>(<span className="syntax-string">"Open To Work"</span>);</span></div>
                    <div className="flex"><span className="w-6 text-gray-600 select-none text-right pr-2 border-r border-gray-800 mr-2">11</span><span className="pl-3">&#125;</span></div>
                    <div className="flex"><span className="w-6 text-gray-600 select-none text-right pr-2 border-r border-gray-800 mr-2">12</span><span>&#125;</span></div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="python"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex"><span className="w-6 text-gray-600 select-none text-right pr-2 border-r border-gray-800 mr-2">1</span><span><span className="syntax-keyword">import</span> cv2</span></div>
                    <div className="flex"><span className="w-6 text-gray-600 select-none text-right pr-2 border-r border-gray-800 mr-2">2</span><span><span className="syntax-keyword">import</span> ai_verification <span class="syntax-keyword">as</span> ai</span></div>
                    <div className="flex"><span className="w-6 text-gray-600 select-none text-right pr-2 border-r border-gray-800 mr-2">3</span><span></span></div>
                    <div className="flex"><span className="w-6 text-gray-600 select-none text-right pr-2 border-r border-gray-800 mr-2">4</span><span><span className="syntax-keyword">def</span> <span class="syntax-name">verify_document</span>(file_path):</span></div>
                    <div className="flex"><span className="w-6 text-gray-600 select-none text-right pr-2 border-r border-gray-800 mr-2">5</span><span className="pl-3"><span className="syntax-comment"># OpenCV Image Processing</span></span></div>
                    <div className="flex"><span className="w-6 text-gray-600 select-none text-right pr-2 border-r border-gray-800 mr-2">6</span><span className="pl-3">img = cv2.imread(file_path)</span></div>
                    <div className="flex"><span className="w-6 text-gray-600 select-none text-right pr-2 border-r border-gray-800 mr-2">7</span><span className="pl-3">quality = cv2.Laplacian(img, cv2.CV_64F).var()</span></div>
                    <div className="flex"><span className="w-6 text-gray-600 select-none text-right pr-2 border-r border-gray-800 mr-2">8</span><span className="pl-3"></span></div>
                    <div className="flex"><span className="w-6 text-gray-600 select-none text-right pr-2 border-r border-gray-800 mr-2">9</span><span className="pl-3"><span className="syntax-keyword">if</span> quality &gt; <span class="syntax-number">100</span>:</span></div>
                    <div className="flex"><span className="w-6 text-gray-600 select-none text-right pr-2 border-r border-gray-800 mr-2">10</span><span className="pl-6">result = ai.verify_profile_text(img)</span></div>
                    <div className="flex"><span className="w-6 text-gray-600 select-none text-right pr-2 border-r border-gray-800 mr-2">11</span><span className="pl-6"><span className="syntax-keyword">return</span> &#123;<span class="syntax-string">"status"</span>: result.status, <span class="syntax-string">"score"</span>: result.score&#125;</span></div>
                    <div className="flex"><span className="w-6 text-gray-600 select-none text-right pr-2 border-r border-gray-800 mr-2">12</span><span className="pl-3"><span className="syntax-keyword">return</span> &#123;<span class="syntax-string">"status"</span>: <span class="syntax-string">"Low Quality"</span>, <span class="syntax-string">"score"</span>: <span class="syntax-number">0.0</span>&#125;</span></div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
