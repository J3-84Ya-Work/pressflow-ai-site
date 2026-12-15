
import React, { useState, useEffect } from 'react';
import { App } from '../../types';
import Modal from '../common/Modal';

interface AppFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (app: Omit<App, 'id'> | App) => void;
  initialData?: App | null;
}

const AppFormModal: React.FC<AppFormModalProps> = ({ isOpen, onClose, onSubmit, initialData }) => {
  const [app, setApp] = useState({
    title: '', description: '', keywords: '', price: '', iconUrl: '', features: '', screenshots: ''
  });

  useEffect(() => {
    if (initialData) {
      setApp({
        ...initialData,
        keywords: initialData.keywords.join(', '),
        features: initialData.features.join(', '),
        screenshots: initialData.screenshots.join(', '),
      });
    } else {
      setApp({ title: '', description: '', keywords: '', price: '', iconUrl: '', features: '', screenshots: '' });
    }
  }, [initialData, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setApp(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const processedApp = {
      ...app,
      ...(initialData && {id: initialData.id}),
      keywords: app.keywords.split(',').map(k => k.trim()),
      features: app.features.split(',').map(f => f.trim()),
      screenshots: app.screenshots.split(',').map(s => s.trim()),
    };
    onSubmit(processedApp);
  };

  const fields = [
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'description', label: 'Description', type: 'textarea' },
      { name: 'price', label: 'Price', type: 'text' },
      { name: 'iconUrl', label: 'Icon URL', type: 'text' },
      { name: 'keywords', label: 'Keywords (comma-separated)', type: 'text' },
      { name: 'features', label: 'Features (comma-separated)', type: 'textarea' },
      { name: 'screenshots', label: 'Screenshots (comma-separated URLs)', type: 'textarea' },
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={initialData ? 'Edit App' : 'Add New App'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {fields.map(field => (
             <div key={field.name}>
             <label className="block text-sm font-medium text-slate-300">{field.label}</label>
             {field.type === 'textarea' ? (
                 <textarea
                     name={field.name}
                     value={app[field.name as keyof typeof app]}
                     onChange={handleChange}
                     rows={3}
                     className="mt-1 block w-full bg-slate-900 border border-slate-600 rounded-md py-2 px-3 text-slate-200 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500"
                 />
             ) : (
                 <input
                     type="text"
                     name={field.name}
                     value={app[field.name as keyof typeof app]}
                     onChange={handleChange}
                     className="mt-1 block w-full bg-slate-900 border border-slate-600 rounded-md py-2 px-3 text-slate-200 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500"
                 />
             )}
         </div>
        ))}
        <div className="flex justify-end gap-4 pt-4">
            <button type="button" onClick={onClose} className="bg-slate-600 hover:bg-slate-700 text-white font-bold py-2 px-4 rounded-md">Cancel</button>
            <button type="submit" className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md button-glow">Save App</button>
        </div>
      </form>
    </Modal>
  );
};

export default AppFormModal;
