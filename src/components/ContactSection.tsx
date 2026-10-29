import React, { useState } from 'react';
import { Mail, MapPin, Phone, ExternalLink } from 'lucide-react';
import toast from 'react-hot-toast';
import emailjs from '@emailjs/browser';
import { WhatsAppIcon, WHATSAPP_LINK } from './WhatsAppIcon';
import { trackContactSubmit } from '../lib/analyticsTracker';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form fields
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    // Validate email format
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);

    try {
      // Send email via EmailJS
     await emailjs.send("service_pvmg2eu","template_qp47y8a",{
     name: formData.name,
     time: "Now",
     message: formData.message,
     email: formData.email,
     },"SvvVFaBm31l9MSLgd");

      // Track contact form submission
      trackContactSubmit(formData.name, formData.email);

      // Success notification
      toast.success('Message sent successfully! I will respond soon.', {
        duration: 4000,
        position: 'top-center',
        style: {
          background: '#222222',
          color: '#fff',
          borderRadius: '8px',
        },
      });

      // Reset form
      setFormData({
        name: '',
        email: '',
        message: ''
      });

    } catch (error) {
      console.error('Failed to send message:', error);
      toast.error('Failed to send message. Please try again or email me directly at piyushsangam222@gmail.com', {
        duration: 5000,
        position: 'top-center',
        style: {
          background: '#ff3333',
          color: '#fff',
          borderRadius: '8px',
        },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#222222] mb-4">Get In Touch</h2>
          <p className="text-lg text-[#7B7B7B] max-w-2xl mx-auto">
            Let's discuss your next project or just say hello
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-bold text-[#222222] mb-8">Contact Information</h3>
            
            <div className="space-y-6">
              <div className="flex items-center">
                <div className="p-3 bg-[#F8F8F8] rounded-lg mr-4">
                  <Mail size={24} className="text-[#222222]" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#222222]">Email</h4>
                  <a href="mailto:piyushsangam222@gmail.com" className="text-[#7B7B7B] hover:text-[#222222] transition-colors">
                    piyushsangam222@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center">
                <div className="p-3 bg-[#F8F8F8] rounded-lg mr-4">
                  <Phone size={24} className="text-[#222222]" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#222222]">Phone</h4>
                  <a href="tel:+916392448979" className="text-[#7B7B7B] hover:text-[#222222] transition-colors">
                    +91 6392448979
                  </a>
                </div>
              </div>

              <div className="flex items-center">
                <div className="p-3 bg-[#25D366]/10 text-[#25D366] rounded-lg mr-4">
                  <WhatsAppIcon size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-[#222222]">WhatsApp</h4>
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#25D366] hover:text-[#1ea952] font-medium transition-colors inline-flex items-center text-sm"
                  >
                    Chat on WhatsApp (+91 6392448979)
                    <ExternalLink size={13} className="ml-1" />
                  </a>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="p-3 bg-[#F8F8F8] rounded-lg mr-4">
                  <MapPin size={24} className="text-[#222222]" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#222222]">Location</h4>
                  <p className="text-[#7B7B7B]">NIT Hamirpur, India</p>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Callout */}
            <div className="mt-8 p-6 bg-gradient-to-br from-[#25D366]/10 to-[#128C7E]/10 border border-[#25D366]/25 rounded-2xl">
              <div className="flex items-center space-x-3 mb-2">
                <span className="p-2 bg-[#25D366] text-white rounded-lg shadow-sm">
                  <WhatsAppIcon size={20} />
                </span>
                <h4 className="font-bold text-[#222222]">Prefer direct chat?</h4>
              </div>
              <p className="text-sm text-[#7B7B7B] mb-4 leading-relaxed">
                Reach out instantly on WhatsApp for freelance opportunities, full-time roles, or tech collabs.
              </p>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-sm rounded-xl shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
              >
                <WhatsAppIcon size={18} className="mr-2" />
                WhatsApp Me
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-[#222222] font-medium mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-[#7B7B7B]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#222222] focus:border-transparent bg-[#F8F8F8]"
                  placeholder="Your Name"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-[#222222] font-medium mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-[#7B7B7B]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#222222] focus:border-transparent bg-[#F8F8F8]"
                  placeholder="your.email@example.com"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-[#222222] font-medium mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-[#7B7B7B]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#222222] focus:border-transparent bg-[#F8F8F8] resize-none"
                  placeholder="Your message..."
                />
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full bg-[#222222] text-white py-3 px-6 rounded-lg hover:bg-[#7B7B7B] transition-colors duration-300 font-medium ${
                  isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </span>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;