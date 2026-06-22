import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function Contact({ onShowToast }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    // Map tailwind ID format to state keys
    const stateKey = id.replace('form-', '');
    setFormData(prev => ({
      ...prev,
      [stateKey]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) return;

    setIsSubmitting(true);

    // Simulate database / server network delay
    setTimeout(() => {
      setIsSubmitting(false);
      
      // Trigger floating success notification callback in parent App.jsx
      onShowToast(`Thank you, ${formData.name}! Your message has been sent successfully. Saurabh will contact you shortly.`);
      
      // Reset state
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 md:py-28 border-t border-gray-900/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-cyan-500 font-mono text-sm tracking-widest uppercase block mb-2">// 07. Start a conversation</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">Get In Touch</h2>
          <div className="h-1 w-20 bg-cyan-500 mt-4 rounded-full mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto w-full">
          
          {/* Info Column */}
          <motion.div 
            className="lg:col-span-5 space-y-8 text-left"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-xl font-bold text-white font-display">Let's discuss job opportunities!</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              I am actively seeking software engineering positions, Java/Spring Boot backend developer roles, or Python developer positions. My channels are always open, and I will do my best to respond promptly.
            </p>

            {/* Direct Contact links */}
            <div className="space-y-4 text-sm font-mono">
              <a 
                href="mailto:saurabh28604@gmail.com" 
                className="flex items-center space-x-3.5 text-gray-400 hover:text-cyan-400 transition-colors group"
              >
                <span className="w-10 h-10 rounded-lg bg-gray-900 border border-gray-800 flex items-center justify-center text-cyan-500 group-hover:border-cyan-500/30 transition-all">
                  <i className="fa-solid fa-envelope"></i>
                </span>
                <span>saurabh28604@gmail.com</span>
              </a>

              <a 
                href="tel:+917762908005" 
                className="flex items-center space-x-3.5 text-gray-400 hover:text-cyan-400 transition-colors group"
              >
                <span className="w-10 h-10 rounded-lg bg-gray-900 border border-gray-800 flex items-center justify-center text-cyan-500 group-hover:border-cyan-500/30 transition-all">
                  <i className="fa-solid fa-phone"></i>
                </span>
                <span>+91 77629-08005</span>
              </a>

              <div className="flex items-center space-x-3.5 text-gray-400">
                <span className="w-10 h-10 rounded-lg bg-gray-900 border border-gray-800 flex items-center justify-center text-cyan-500">
                  <i className="fa-solid fa-map-location-dot"></i>
                </span>
                <span>Noida, India</span>
              </div>
            </div>

            {/* Social icons */}
            <div className="space-y-3 pt-4">
              <p className="text-xs font-mono uppercase text-gray-500">Find me on</p>
              <div className="flex space-x-4">
                <a 
                  href="https://linkedin.com/in/saurabh-kumar-singh-4836022b7" 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-10 h-10 rounded-lg glass-panel flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-500/40 hover:-translate-y-1 transition-all" 
                  aria-label="LinkedIn Profile"
                >
                  <i className="fa-brands fa-linkedin-in text-lg"></i>
                </a>
                <a 
                  href="https://github.com/Saurabh280604" 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-10 h-10 rounded-lg glass-panel flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-500/40 hover:-translate-y-1 transition-all" 
                  aria-label="GitHub Profile"
                >
                  <i className="fa-brands fa-github text-lg"></i>
                </a>
                <a 
                  href="mailto:saurabh28604@gmail.com" 
                  className="w-10 h-10 rounded-lg glass-panel flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-500/40 hover:-translate-y-1 transition-all" 
                  aria-label="Send Email Direct"
                >
                  <i className="fa-solid fa-envelope-open-text text-lg"></i>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Form Column */}
          <motion.div 
            className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-xl border border-gray-800 text-left"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="form-name" className="block text-xs font-mono uppercase text-gray-400 mb-1.5">Full Name</label>
                  <input 
                    type="text" 
                    id="form-name" 
                    required 
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe" 
                    className="w-full bg-gray-900/50 border border-gray-800 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:border-cyan-500 focus:outline-none glow-input font-sans"
                  />
                </div>
                <div>
                  <label htmlFor="form-email" className="block text-xs font-mono uppercase text-gray-400 mb-1.5">Email Address</label>
                  <input 
                    type="email" 
                    id="form-email" 
                    required 
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com" 
                    className="w-full bg-gray-900/50 border border-gray-800 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:border-cyan-500 focus:outline-none glow-input font-sans"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="form-subject" className="block text-xs font-mono uppercase text-gray-400 mb-1.5">Subject</label>
                <input 
                  type="text" 
                  id="form-subject" 
                  required 
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Job Opportunity - Java Developer" 
                  className="w-full bg-gray-900/50 border border-gray-800 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:border-cyan-500 focus:outline-none glow-input font-sans"
                />
              </div>

              <div>
                <label htmlFor="form-message" className="block text-xs font-mono uppercase text-gray-400 mb-1.5">Message</label>
                <textarea 
                  id="form-message" 
                  required 
                  rows="5" 
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hi Saurabh, we are looking for a Java Backend developer..." 
                  className="w-full bg-gray-900/50 border border-gray-800 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:border-cyan-500 focus:outline-none glow-input resize-none font-sans"
                ></textarea>
              </div>

              <div className="pt-2">
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className={`w-full sm:w-auto px-6 py-3 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium text-sm transition-all shadow-md shadow-cyan-600/10 flex items-center justify-center gap-2 ${
                    isSubmitting ? 'opacity-75 cursor-not-allowed' : ''
                  }`}
                >
                  <span>{isSubmitting ? 'Sending Message...' : 'Send Message'}</span>
                  {isSubmitting ? (
                    <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd" />
                    </svg>
                  )}
                </button>
              </div>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
