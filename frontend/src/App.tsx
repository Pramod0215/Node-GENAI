import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from '@/containers/auth/context/AuthContext';
import { PatientsProvider } from '@/containers/patients/context/PatientsContext';
import { AppointmentsProvider } from '@/containers/appointments/context/AppointmentsContext';
import { BillingProvider } from '@/containers/billing/context/BillingContext';
import { AIAssistantProvider } from '@/containers/ai-assistant/context/AIAssistantContext';
import AppRoutes from '@/routes/AppRoutes';
import './index.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <PatientsProvider>
          <AppointmentsProvider>
            <BillingProvider>
              <AIAssistantProvider>
                <AppRoutes />
              </AIAssistantProvider>
            </BillingProvider>
          </AppointmentsProvider>
        </PatientsProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
