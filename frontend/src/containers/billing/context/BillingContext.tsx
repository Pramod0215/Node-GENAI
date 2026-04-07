import React, { createContext, useState,type ReactNode } from 'react';
import type { Invoice } from '@/types';

interface BillingContextType {
  invoices: Invoice[];
  setInvoices: (invoices: Invoice[]) => void;
  addInvoice: (invoice: Invoice) => void;
  updateInvoice: (invoice: Invoice) => void;
  deleteInvoice: (id: string) => void;
}

export const BillingContext = createContext<BillingContextType | undefined>(undefined);

interface BillingProviderProps {
  children: ReactNode;
}

export const BillingProvider: React.FC<BillingProviderProps> = ({ children }) => {
  const [invoices, setInvoices] = useState<Invoice[]>([]);

  const addInvoice = (invoice: Invoice) => {
    setInvoices((prev) => [...prev, invoice]);
  };

  const updateInvoice = (invoice: Invoice) => {
    setInvoices((prev) =>
      prev.map((inv) => (inv.id === invoice.id ? invoice : inv))
    );
  };

  const deleteInvoice = (id: string) => {
    setInvoices((prev) => prev.filter((inv) => inv.id !== id));
  };

  const value: BillingContextType = {
    invoices,
    setInvoices,
    addInvoice,
    updateInvoice,
    deleteInvoice,
  };

  return (
    <BillingContext.Provider value={value}>{children}</BillingContext.Provider>
  );
};
