
import React from 'react';
import AppCard from './AppCard';
import { useApps } from '../hooks/useApps';

const AppGrid: React.FC = () => {
  const { apps } = useApps();
  
  return (
    <section className="py-12">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-8">Our Solutions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {apps.map(app => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AppGrid;
