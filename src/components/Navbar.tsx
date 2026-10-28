import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Download, Menu, X, FileText } from 'lucide-react';
import { useCvModal } from '../context/CvModalContext';

const Navbar = () => {
  const { openCv } = useCvModal();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ['home', 'about', 'skills', 'projects', 'services', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (currentSection) setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Portfolio' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between md:justify-center items-center py-4">
          {/* Mobile Logo / Brand */}
          <div className="md:hidden">
            <button
              onClick={() => scrollToSection('home')}
              className="text-lg font-bold text-[#222222] tracking-tight"
            >
              Piyush Sangam
            </button>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-3 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer ${
                  activeSection === item.id ? 'text-[#222222]' : 'text-[#7B7B7B] hover:text-[#222222]'
                }`}
                whileHover={{ y: -2 }}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeSection"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#222222]"
                    initial={false}
                  />
                )}
              </motion.button>
            ))}

            {/* Quick CV Action Button */}
            <motion.button
              onClick={openCv}
              className="inline-flex items-center px-4 py-1.5 text-xs font-semibold bg-[#222222] text-white rounded-full hover:bg-[#3d3d3d] transition-all shadow-sm cursor-pointer ml-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Eye size={13} className="mr-1.5" />
              View CV
            </motion.button>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={openCv}
              className="inline-flex items-center px-2.5 py-1 text-xs font-semibold bg-[#222222] text-white rounded-full"
            >
              <Eye size={12} className="mr-1" /> CV
            </button>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-[#222222] hover:text-[#7B7B7B] rounded-lg transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/98 border-b border-gray-200 shadow-xl overflow-hidden px-4 py-4"
          >
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? 'bg-gray-100 text-[#222222]'
                      : 'text-[#7B7B7B] hover:text-[#222222] hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <div className="pt-2 border-t border-gray-100 flex flex-col space-y-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openCv();
                  }}
                  className="flex items-center justify-center w-full px-4 py-2 text-sm font-semibold text-white bg-[#222222] rounded-lg shadow-sm"
                >
                  <Eye size={15} className="mr-2" />
                  View CV Online
                </button>
                <a
                  href="/Piyush_Sangam_NITH_Resume.pdf"
                  download="Piyush_Sangam_Resume.pdf"
                  className="flex items-center justify-center w-full px-4 py-2 text-sm font-medium text-[#222222] border border-[#222222] rounded-lg"
                >
                  <Download size={15} className="mr-2" />
                  Download CV (PDF)
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
