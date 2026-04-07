import { useContext } from 'react';
import { AIAssistantContext } from '../context/AIAssistantContext';

export const useAIAssistant = () => {
  const context = useContext(AIAssistantContext);
  if (!context) {
    throw new Error('useAIAssistant must be used within AIAssistantProvider');
  }
  return context;
};
