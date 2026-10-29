import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, ExternalLink, FileText, Loader2, Maximize2 } from 'lucide-react';
import { WhatsAppIcon, WHATSAPP_LINK } from '../components/WhatsAppIcon';
import { trackCvAction } from '../lib/analyticsTracker';

const RESUME_PATH = '/Piyush_Sangam_NITH_Resume.pdf';
const RESUME_DOWNLOAD_NAME = 'Piyush_Sangam_Resume.pdf';

const CvPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="min-h-screen bg-[#F8F8F8] flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link
            to="/"
            className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-[#222222] hover:text-white hover:bg-[#222222] rounded-lg transition-all duration-200 border border-gray-200 hover:border-[#222222]"
          >
            <ArrowLeft size={16} className="mr-1.5" />
            <span>Portfolio</span>
          </Link>

          <div className="hidden sm:flex items-center space-x-2">
            <div className="p-1.5 bg-[#222222] text-white rounded-md">
              <FileText size={16} />
            </div>
            <div>
              <h1 className="text-sm md:text-base font-semibold text-[#222222] leading-tight">
                Piyush Sangam — Curriculum Vitae
              </h1>
              <p className="text-xs text-[#7B7B7B]">
                NIT Hamirpur • Full Stack Developer, AI Engineering & Automations
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2.5">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-3 py-1.5 text-xs sm:text-sm font-medium text-emerald-700 bg-emerald-50 hover:bg-[#25D366] hover:text-white rounded-lg transition-colors duration-200"
          >
            <WhatsAppIcon size={15} className="sm:mr-1.5" />
            <span className="hidden sm:inline">WhatsApp Me</span>
          </a>

          <a
            href={RESUME_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-3 py-1.5 text-xs sm:text-sm font-medium text-[#222222] bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200"
          >
            <ExternalLink size={15} className="sm:mr-1.5" />
            <span className="hidden sm:inline">Open in New Tab</span>
          </a>

          <a
            href={RESUME_PATH}
            download={RESUME_DOWNLOAD_NAME}
            onClick={() => trackCvAction('download_pdf')}
            className="inline-flex items-center px-4 py-1.5 text-xs sm:text-sm font-medium text-white bg-[#222222] hover:bg-[#3d3d3d] rounded-lg transition-colors duration-200 shadow-sm"
          >
            <Download size={15} className="sm:mr-1.5" />
            <span>Download CV</span>
          </a>
        </div>
      </header>

      {/* Main PDF Viewer */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-2 sm:p-4 md:p-6 flex flex-col">
        <div className="relative flex-1 bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden min-h-[calc(100vh-140px)]">
          {isLoading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/90 z-10 text-[#7B7B7B]">
              <Loader2 size={36} className="animate-spin text-[#222222] mb-3" />
              <p className="text-sm font-medium">Loading CV document...</p>
            </div>
          )}

          <iframe
            src={`${RESUME_PATH}#toolbar=1&navpanes=0&view=FitH`}
            title="Piyush Sangam Curriculum Vitae"
            className="w-full h-full border-0 min-h-[calc(100vh-140px)]"
            onLoad={() => setIsLoading(false)}
          />
        </div>

        {/* Mobile / Fallback Helper Banner */}
        <div className="mt-3 text-center text-xs text-[#7B7B7B] flex flex-wrap items-center justify-center gap-2">
          <span>Trouble viewing the document?</span>
          <a
            href={RESUME_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#222222] font-medium hover:underline inline-flex items-center"
          >
            <Maximize2 size={12} className="mr-1" /> Open directly in browser
          </a>
          <span>or</span>
          <a
            href={RESUME_PATH}
            download={RESUME_DOWNLOAD_NAME}
            className="text-[#222222] font-medium hover:underline inline-flex items-center"
          >
            <Download size={12} className="mr-1" /> Download PDF directly
          </a>
        </div>
      </main>
    </div>
  );
};

export default CvPage;
