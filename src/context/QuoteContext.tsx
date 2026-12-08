import React, { createContext, useContext, useState } from 'react';

interface QuoteContextValue {
  selectedService: string;
  setSelectedService: (service: string) => void;
  estimatedBill: number;
  setEstimatedBill: (bill: number) => void;
  isQuoteDrawerOpen: boolean;
  openQuoteDrawer: (serviceName?: string) => void;
  closeQuoteDrawer: () => void;
}

const QuoteContext = createContext<QuoteContextValue | undefined>(undefined);

export const QuoteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedService, setSelectedService] = useState<string>('Rooftop Solar Installation');
  const [estimatedBill, setEstimatedBill] = useState<number>(5000);
  const [isQuoteDrawerOpen, setIsQuoteDrawerOpen] = useState<boolean>(false);

  const openQuoteDrawer = (serviceName?: string) => {
    if (serviceName) {
      setSelectedService(serviceName);
    }
    setIsQuoteDrawerOpen(true);
  };

  const closeQuoteDrawer = () => {
    setIsQuoteDrawerOpen(false);
  };

  return (
    <QuoteContext.Provider
      value={{
        selectedService,
        setSelectedService,
        estimatedBill,
        setEstimatedBill,
        isQuoteDrawerOpen,
        openQuoteDrawer,
        closeQuoteDrawer,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
};

export const useQuote = (): QuoteContextValue => {
  const ctx = useContext(QuoteContext);
  if (!ctx) {
    throw new Error('useQuote must be used within QuoteProvider');
  }
  return ctx;
};
