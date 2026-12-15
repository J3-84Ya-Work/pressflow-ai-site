
import React from 'react';
import { Expert } from '../types';

interface ExpertCardProps {
  expert: Expert;
}

const ExpertCard: React.FC<ExpertCardProps> = ({ expert }) => {
  return (
    <div className="bg-slate-800 rounded-lg p-4 flex items-center gap-4 my-2 border border-slate-700">
      <img src={expert.photoUrl} alt={expert.name} className="w-16 h-16 rounded-full border-2 border-blue-500" />
      <div>
        <h4 className="font-bold text-blue-400">{expert.name}</h4>
        <p className="text-sm text-slate-300">{expert.specialty}</p>
        <p className="text-xs text-slate-400">{expert.experience} years of experience</p>
      </div>
    </div>
  );
};

export default ExpertCard;
