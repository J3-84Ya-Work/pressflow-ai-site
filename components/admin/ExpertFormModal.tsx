
import React, { useState, useEffect } from 'react';
import { Expert } from '../../types';
import Modal from '../common/Modal';

interface ExpertFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (expert: Omit<Expert, 'id'> | Expert) => void;
  initialData?: Expert | null;
}

const ExpertFormModal: React.FC<ExpertFormModalProps> = ({ isOpen, onClose, onSubmit, initialData }) => {
  const [expert, setExpert] = useState({
    name: '', specialty: '', experience: 0, photoUrl: '', contactInfo: ''
  });

  useEffect(() => {
    if (initialData) {
      setExpert(initialData);
    } else {
      setExpert({ name: '', specialty: '', experience: 0, photoUrl: '', contactInfo: '' });
    }
  }, [initialData, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setExpert(prev => ({ ...prev, [name]: type === 'number' ? parseInt(value) || 0 : value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const processedExpert = {
        ...expert,
        ...(initialData && {id: initialData.id}),
    };
    onSubmit(processedExpert);
  };

  const fields = [
      { name: 'name', label: 'Name', type: 'text' },
      { name: 'specialty', label: 'Specialty', type: 'text' },
      { name: 'experience', label: 'Experience (years)', type: 'number' },
      { name: 'photoUrl', label: 'Photo URL', type: 'text' },
      { name: 'contactInfo', label: 'Contact Info', type: 'text' },
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={initialData ? 'Edit Expert' : 'Add New Expert'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {fields.map(field => (
             <div key={field.name}>
             <label className="block text-sm font-medium text-slate-300">{field.label}</label>
             <input
                 type={field.type}
                 name={field.name}
                 value={expert[field.name as keyof typeof expert]}
                 onChange={handleChange}
                 className="mt-1 block w-full bg-slate-900 border border-slate-600 rounded-md py-2 px-3 text-slate-200 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500"
             />
         </div>
        ))}
        <div className="flex justify-end gap-4 pt-4">
            <button type="button" onClick={onClose} className="bg-slate-600 hover:bg-slate-700 text-white font-bold py-2 px-4 rounded-md">Cancel</button>
            <button type="submit" className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md button-glow">Save Expert</button>
        </div>
      </form>
    </Modal>
  );
};

export default ExpertFormModal;
