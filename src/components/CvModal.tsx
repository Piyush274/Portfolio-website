import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ExternalLink, FileText, Loader2, Maximize2 } from 'lucide-react';
import { WhatsAppIcon, WHATSAPP_LINK } from './WhatsAppIcon';
import { trackCvAction } from '../lib/analyticsTracker';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RESUME_PATH = '/Piyush_Sangam_NITH_Resume.pdf';
const RESUME_DOWNLOAD_NAME = 'Piyush_Sangam_Resume.pdf';

const CvModal: React.FC<CvModalProps> = ({ isOpen, onClose }) => {
  const [isLoading, setIsLoading] = useState(true);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      setIsLoading(true);
      trackCvAction('view_modal');
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cv-modal-title"
            className="relative w-full max-w-5xl h-[92vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden z-10 border border-black/10"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-gray-200 bg-white select-none">
              <div className="flex items-center space-x-3 min-w-0">
                <div className="p-2 bg-[#222222] text-white rounded-lg shrink-0">
                  <FileText size={18} />
                </div>
                <div className="truncate">
                  <h2 id="cv-modal-title" className="text-base sm:text-lg font-semibold text-[#222222] truncate">
                    Piyush Sangam — Curriculum Vitae
                  </h2>
                  <p className="text-xs text-[#7B7B7B] hidden sm:block truncate">
                    Full Stack Developer, AI Engineering & Automation Specialist • NIT Hamirpur
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-2 shrink-0">
                {/* Open in New Tab */}
                <a
                  href={RESUME_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open PDF in new tab"
                  className="inline-flex items-center px-3 py-1.5 text-xs sm:text-sm font-medium text-[#222222] bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200"
                >
                  <ExternalLink size={15} className="sm:mr-1.5" />
                  <span className="hidden sm:inline">New Tab</span>
                </a>

                {/* WhatsApp Action */}
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="WhatsApp Me (+91 6392448979)"
                  className="inline-flex items-center px-3 py-1.5 text-xs sm:text-sm font-medium text-emerald-700 bg-emerald-50 hover:bg-[#25D366] hover:text-white rounded-lg transition-colors duration-200"
                >
                  <WhatsAppIcon size={15} className="sm:mr-1.5" />
                  <span className="hidden sm:inline">WhatsApp</span>
                </a>

                {/* Download Button */}
                <a
                  href={RESUME_PATH}
                  download={RESUME_DOWNLOAD_NAME}
                  onClick={() => trackCvAction('download_pdf')}
                  title="Download CV"
                  className="inline-flex items-center px-3 py-1.5 text-xs sm:text-sm font-medium text-white bg-[#222222] hover:bg-[#3d3d3d] rounded-lg transition-colors duration-200 shadow-sm"
                >
                  <Download size={15} className="sm:mr-1.5" />
                  <span className="hidden sm:inline">Download CV</span>
                  <span className="sm:hidden">Download</span>
                </a>

                {/* Close Button */}
                <button
                  onClick={onClose}
                  aria-label="Close CV Viewer"
                  className="p-1.5 text-gray-500 hover:text-[#222222] hover:bg-gray-100 rounded-lg transition-colors duration-200"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Viewer Body */}
            <div className="relative flex-1 bg-neutral-100 w-full overflow-hidden">
              {isLoading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-neutral-50/80 z-10 text-[#7B7B7B]">
                  <Loader2 size={36} className="animate-spin text-[#222222] mb-3" />
                  <p className="text-sm font-medium">Loading CV...</p>
                </div>
              )}

              <iframe
                src={`${RESUME_PATH}#toolbar=1&navpanes=0&view=FitH`}
                title="Piyush Sangam Curriculum Vitae"
                className="w-full h-full border-0"
                onLoad={() => setIsLoading(false)}
              />
            </div>

            {/* Mobile / Fallback Footer */}
            <div className="px-4 py-2.5 bg-gray-50 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between text-xs text-[#7B7B7B] gap-2">
              <span>
                Viewing directly on website. No download required.
              </span>
              <div className="flex items-center space-x-3">
                <a
                  href={RESUME_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#222222] font-medium hover:underline inline-flex items-center"
                >
                  <Maximize2 size={12} className="mr-1" /> Fullscreen Mode
                </a>
                <span>•</span>
                <a
                  href={RESUME_PATH}
                  download={RESUME_DOWNLOAD_NAME}
                  className="text-[#222222] font-medium hover:underline inline-flex items-center"
                >
                  <Download size={12} className="mr-1" /> Download PDF
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CvModal;
