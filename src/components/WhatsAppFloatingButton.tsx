import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { WhatsAppIcon, WHATSAPP_LINK } from './WhatsAppIcon';

export const WhatsAppFloatingButton: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.aside
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.8 }}
      className="fixed bottom-6 right-6 z-40 flex items-center"
      aria-label="Contact options"
    >
      <motion.a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Me (+91 6392448979)"
        title="WhatsApp Me (+91 6392448979)"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative flex items-center bg-[#25D366] hover:bg-[#20ba59] text-white p-3.5 sm:px-4 sm:py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-[#25D366]/40 cursor-pointer"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
      >
        {/* Active Online Pulse Indicator */}
        <span className="absolute top-0 right-0 -mt-0.5 -mr-0.5 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-400 border-2 border-white"></span>
        </span>

        {/* WhatsApp Icon */}
        <WhatsAppIcon size={24} className="shrink-0" />

        {/* Text on larger screens or hover */}
        <span className="max-w-0 sm:max-w-xs overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 font-semibold text-sm pl-0 group-hover:pl-2 sm:pl-2">
          WhatsApp Me
        </span>

        {/* Floating Tooltip for mobile / quick preview */}
        {isHovered && (
          <span className="hidden lg:block absolute bottom-full right-0 mb-3 px-3 py-1.5 bg-[#222222] text-white text-xs font-medium rounded-lg shadow-xl whitespace-nowrap border border-white/10 pointer-events-none">
            Chat on WhatsApp: +91 6392448979
            <span className="absolute top-full right-5 -mt-1 border-4 border-transparent border-t-[#222222]" />
          </span>
        )}
      </motion.a>
    </motion.aside>
  );
};

export default WhatsAppFloatingButton;
