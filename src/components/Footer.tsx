import React from 'react';
import { Github, Linkedin, Heart, Mail, Code2 } from 'lucide-react';
import { WhatsAppIcon, WHATSAPP_LINK } from './WhatsAppIcon';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Portfolio', href: '#projects' },
    { label: 'Services', href: '#services' },
    { label: 'Curriculum Vitae (CV)', href: '/cv' },
  ];

  return (
    <footer className="bg-[#222222] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4 cursor-pointer" onClick={scrollToTop}>
              Piyush Sangam
            </h3>
            <p className="text-[#7B7B7B] leading-relaxed text-sm">
              Full Stack Web Developer, AI Engineering & Automation Specialist passionate about engineering high-performance web systems and intelligent agentic workflows.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <nav className="space-y-2">
              {navLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="block text-[#7B7B7B] hover:text-white transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Social & Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Connect</h4>
            <div className="flex space-x-3 mb-4">
              <a
                href="https://github.com/Piyush274"
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                className="p-2 bg-[#7B7B7B] rounded-lg hover:bg-white hover:text-[#222222] transition-colors duration-300"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/piyush-sangam-45b42034b/"
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
                className="p-2 bg-[#7B7B7B] rounded-lg hover:bg-white hover:text-[#222222] transition-colors duration-300"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://leetcode.com/u/piyush_274/"
                target="_blank"
                rel="noopener noreferrer"
                title="LeetCode"
                className="p-2 bg-[#7B7B7B] rounded-lg hover:bg-white hover:text-[#222222] transition-colors duration-300"
              >
                <Code2 size={20} />
              </a>
              <a
                href="mailto:piyushsangam222@gmail.com"
                title="Email"
                className="p-2 bg-[#7B7B7B] rounded-lg hover:bg-white hover:text-[#222222] transition-colors duration-300"
              >
                <Mail size={20} />
              </a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                title="WhatsApp Me (+91 6392448979)"
                className="p-2 bg-[#7B7B7B] rounded-lg hover:bg-[#25D366] hover:text-white transition-colors duration-300"
              >
                <WhatsAppIcon size={20} />
              </a>
            </div>
            <p className="text-[#7B7B7B] text-sm mb-1">
              piyushsangam222@gmail.com
            </p>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7B7B7B] hover:text-[#25D366] text-sm transition-colors block"
            >
              +91 6392448979 (WhatsApp)
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#7B7B7B]/20 mt-8 pt-8 flex justify-center items-center">
          <p className="text-[#7B7B7B] text-sm flex items-center">
            © 2026 Piyush Sangam. Made with <Heart size={16} className="mx-1 text-red-500" /> and code.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
