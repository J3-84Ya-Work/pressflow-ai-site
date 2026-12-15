
import React from 'react';
import { Link } from 'react-router-dom';
import { App } from '../types';

interface AppCardProps {
  app: App;
  isSearchResult?: boolean;
}

const AppCard: React.FC<AppCardProps> = ({ app, isSearchResult = false }) => {
  const cardContent = (
    <div className={`bg-slate-800 rounded-lg p-4 flex flex-col items-center text-center h-full transition-all duration-300 border border-slate-700 ${!isSearchResult && 'card-glow'}`}>
      <img src={app.iconUrl} alt={`${app.title} icon`} className="w-20 h-20 rounded-full mb-4 border-2 border-slate-600" />
      <h3 className="text-lg font-bold text-cyan-400">{app.title}</h3>
      <p className="text-sm text-slate-400 mt-2 flex-grow">{app.description}</p>
      <div className="mt-4 text-lg font-semibold text-white">{app.price}</div>
    </div>
  );

  return isSearchResult ? (
    <div className="my-2">{cardContent}</div>
  ) : (
    <Link to={`/app/${app.id}`} className="block">
      {cardContent}
    </Link>
  );
};

export default AppCard;
