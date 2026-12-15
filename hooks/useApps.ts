
import { useCallback } from 'react';
import { App } from '../types';
import { APPS_DATA } from '../constants';
import useLocalStorage from './useLocalStorage';

export const useApps = () => {
  const [apps, setApps] = useLocalStorage<App[]>('pressflow-apps', APPS_DATA);

  const getApps = useCallback(() => apps, [apps]);

  const getAppById = useCallback((id: string) => apps.find(app => app.id === id), [apps]);

  const addApp = useCallback((app: Omit<App, 'id'>) => {
    setApps(prev => [...prev, { ...app, id: `app-${Date.now()}` }]);
  }, [setApps]);

  const updateApp = useCallback((updatedApp: App) => {
    setApps(prev => prev.map(app => (app.id === updatedApp.id ? updatedApp : app)));
  }, [setApps]);

  const deleteApp = useCallback((id: string) => {
    setApps(prev => prev.filter(app => app.id !== id));
  }, [setApps]);

  return { apps, getApps, getAppById, addApp, updateApp, deleteApp };
};
