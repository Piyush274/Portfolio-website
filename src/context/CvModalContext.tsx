import React, { createContext, useContext, useState } from 'react';
import CvModal from '../components/CvModal';

interface CvModalContextType {
  isOpen: boolean;
  openCv: () => void;
  closeCv: () => void;
}

const CvModalContext = createContext<CvModalContextType | undefined>(undefined);

export const CvModalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const openCv = () => setIsOpen(true);
  const closeCv = () => setIsOpen(false);

  return (
    <CvModalContext.Provider value={{ isOpen, openCv, closeCv }}>
      {children}
      <CvModal isOpen={isOpen} onClose={closeCv} />
    </CvModalContext.Provider>
  );
};

export const useCvModal = () => {
  const context = useContext(CvModalContext);
  if (!context) {
    throw new Error('useCvModal must be used within a CvModalProvider');
  }
  return context;
};
