
import { useCallback } from 'react';
import { Lead } from '../types';
import useLocalStorage from './useLocalStorage';

export const useLeads = () => {
  const [leads, setLeads] = useLocalStorage<Lead[]>('pressflow-leads', []);

  const getLeads = useCallback(() => leads, [leads]);

  const addLead = useCallback((leadData: Omit<Lead, 'id' | 'status' | 'createdAt'>, query: string) => {
    const newLead: Lead = {
      ...leadData,
      id: `lead-${Date.now()}`,
      status: 'New',
      createdAt: new Date().toISOString(),
      requirements: query,
    };
    setLeads(prev => [...prev, newLead]);
  }, [setLeads]);

  const updateLeadStatus = useCallback((id: string, status: Lead['status']) => {
    setLeads(prev => prev.map(lead => (lead.id === id ? { ...lead, status } : lead)));
  }, [setLeads]);

  return { leads, getLeads, addLead, updateLeadStatus };
};
