
import { useCallback } from 'react';
import { Expert } from '../types';
import { MOCK_EXPERTS } from '../constants';
import useLocalStorage from './useLocalStorage';

export const useExperts = () => {
  const [experts, setExperts] = useLocalStorage<Expert[]>('pressflow-experts', MOCK_EXPERTS);

  const getExperts = useCallback(() => experts, [experts]);

  const getExpertById = useCallback((id: string) => experts.find(expert => expert.id === id), [experts]);

  const addExpert = useCallback((expert: Omit<Expert, 'id'>) => {
    setExperts(prev => [...prev, { ...expert, id: `exp-${Date.now()}` }]);
  }, [setExperts]);

  const updateExpert = useCallback((updatedExpert: Expert) => {
    setExperts(prev => prev.map(exp => (exp.id === updatedExpert.id ? updatedExpert : exp)));
  }, [setExperts]);

  const deleteExpert = useCallback((id: string) => {
    setExperts(prev => prev.filter(exp => exp.id !== id));
  }, [setExperts]);

  return { experts, getExperts, getExpertById, addExpert, updateExpert, deleteExpert };
};
