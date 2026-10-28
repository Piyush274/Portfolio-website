import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowDown, Code2, FileText, Download, Eye } from 'lucide-react';
import { useCvModal } from '../context/CvModalContext';
import { WhatsAppIcon, WHATSAPP_LINK } from './WhatsAppIcon';

const HeroSection = () => {
  const { openCv } = useCvModal();
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-[#F8F8F8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-4 items-center px-20">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-[#7B7B7B] text-lg mb-4"
            >
              Hello, I'm
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-5xl lg:text-7xl font-bold text-[#222222] mb-6"
            >
              Piyush Sangam
            </motion.h1>
            
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-2xl lg:text-3xl text-[#7B7B7B] mb-6 font-medium"
            >
              Full Stack Web Developer, AI Engineering & Automation Specialist
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="text-lg text-[#7B7B7B] mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              I'm a final-year student at NIT Hamirpur, India, with a deep passion for full-stack web development, AI engineering, and automation solutions.
            </motion.p>

            {/* Quick Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="flex flex-wrap justify-center lg:justify-start gap-2 mb-10"
            >
              <span className="px-3 py-1 bg-white border border-[#222222]/15 text-[#222222] rounded-full text-xs font-medium shadow-sm">
                Multi-Agent RAG & LangGraph
              </span>
              <span className="px-3 py-1 bg-white border border-[#222222]/15 text-[#222222] rounded-full text-xs font-medium shadow-sm">
                500+ DSA (LeetCode 1821 Rating)
              </span>
              <span className="px-3 py-1 bg-white border border-[#222222]/15 text-[#222222] rounded-full text-xs font-medium shadow-sm">
                FastAPI, Next.js & n8n Automations
              </span>
            </motion.div>
            
            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.15 }}
              className="flex flex-wrap justify-center lg:justify-start gap-3 mb-6"
            >
              <motion.button
                onClick={openCv}
                className="flex items-center px-5 py-2.5 bg-[#222222] text-white font-medium rounded-lg hover:bg-[#3d3d3d] transition-colors duration-200 text-sm shadow-sm cursor-pointer"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <Eye size={16} className="mr-2" />
                View CV
              </motion.button>
              <motion.a
                href="/Piyush_Sangam_NITH_Resume.pdf"
                download="Piyush_Sangam_Resume.pdf"
                className="flex items-center px-5 py-2.5 bg-white border border-[#222222] text-[#222222] font-medium rounded-lg hover:bg-[#222222] hover:text-white transition-all duration-200 text-sm shadow-sm cursor-pointer"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <Download size={16} className="mr-2" />
                Download CV
              </motion.a>
              <motion.button
                onClick={scrollToAbout}
                className="flex items-center px-5 py-2.5 border border-gray-300 text-[#7B7B7B] hover:text-[#222222] hover:border-[#222222] font-medium rounded-lg transition-colors duration-200 text-sm cursor-pointer"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                View Experience
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.25 }}
              className="flex justify-center lg:justify-start space-x-4"
            >
              <motion.a
                href="https://github.com/Piyush274"
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                className="p-3 bg-[#222222] text-white rounded-full hover:bg-[#7B7B7B] transition-colors duration-300"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github size={22} />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/piyush-sangam-45b42034b/"
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
                className="p-3 bg-[#222222] text-white rounded-full hover:bg-[#7B7B7B] transition-colors duration-300"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Linkedin size={22} />
              </motion.a>
              <motion.a
                href="https://leetcode.com/u/piyush_274/"
                target="_blank"
                rel="noopener noreferrer"
                title="LeetCode (1821 Rating, 500+ Solved)"
                className="p-3 bg-[#222222] text-white rounded-full hover:bg-[#7B7B7B] transition-colors duration-300"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Code2 size={22} />
              </motion.a>
              <motion.a
                href="mailto:piyushsangam222@gmail.com"
                title="Email"
                className="p-3 bg-[#222222] text-white rounded-full hover:bg-[#7B7B7B] transition-colors duration-300"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail size={22} />
              </motion.a>
              <motion.a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                title="WhatsApp Me (+91 6392448979)"
                className="p-3 bg-[#222222] text-white rounded-full hover:bg-[#25D366] transition-colors duration-300"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <WhatsAppIcon size={22} />
              </motion.a> 
            </motion.div>
          </motion.div>
          
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              <motion.div
                className="w-80 h-80 rounded-full bg-gradient-to-br from-[#222222] to-[#7B7B7B] p-1 shadow-2xl overflow-hidden"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-full h-full rounded-full overflow-hidden bg-white">
                  <img 
                    src="/profile.png" 
                    alt="Piyush Sangam"
                    className="w-full h-full rounded-full object-cover object-top"
                    onError={(e) => {
                      const target = e.currentTarget as HTMLImageElement;
                      if (!target.src.endsWith('/profile.jpeg')) {
                        target.src = '/profile.jpeg';
                      }
                    }}
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-[#7B7B7B] hover:text-[#222222] transition-colors duration-300"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown size={24} />
      </motion.button>
    </section>
  );
};

export default HeroSection;
