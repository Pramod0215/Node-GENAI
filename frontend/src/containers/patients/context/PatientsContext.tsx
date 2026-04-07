import React, { createContext, useState, type ReactNode } from 'react';
import type { Patient } from '@/types';

interface PatientsContextType {
  patients: Patient[];
  setPatients: (patients: Patient[]) => void;
  addPatient: (patient: Patient) => void;
  updatePatient: (patient: Patient) => void;
  deletePatient: (id: string) => void;
}

export const PatientsContext = createContext<PatientsContextType | undefined>(undefined);

interface PatientsProviderProps {
  children: ReactNode;
}

export const PatientsProvider: React.FC<PatientsProviderProps> = ({ children }) => {
  const [patients, setPatients] = useState<Patient[]>([]);

  const addPatient = (patient: Patient) => {
    setPatients((prev) => [...prev, patient]);
  };

  const updatePatient = (patient: Patient) => {
    setPatients((prev) =>
      prev.map((p) => (p.id === patient.id ? patient : p))
    );
  };

  const deletePatient = (id: string) => {
    setPatients((prev) => prev.filter((p) => p.id !== id));
  };

  const value: PatientsContextType = {
    patients,
    setPatients,
    addPatient,
    updatePatient,
    deletePatient,
  };

  return (
    <PatientsContext.Provider value={value}>{children}</PatientsContext.Provider>
  );
};
