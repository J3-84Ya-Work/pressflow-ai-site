
import React, { useState } from 'react';
import { useApps } from '../../hooks/useApps';
import { App } from '../../types';
import AppFormModal from './AppFormModal';

const AppManagement: React.FC = () => {
    const { apps, addApp, updateApp, deleteApp } = useApps();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingApp, setEditingApp] = useState<App | null>(null);

    const handleOpenModal = (app?: App) => {
        setEditingApp(app || null);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingApp(null);
    };

    const handleSubmit = (appData: Omit<App, 'id'> | App) => {
        if ('id' in appData) {
            updateApp(appData);
        } else {
            addApp(appData);
        }
        handleCloseModal();
    };

    return (
        <div className="bg-slate-800/50 p-6 rounded-lg">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold text-cyan-400">App Management</h3>
                <button onClick={() => handleOpenModal()} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md button-glow">
                    Add New App
                </button>
            </div>
            <div className="space-y-4">
                {apps.map(app => (
                    <div key={app.id} className="bg-slate-800 p-4 rounded-lg flex justify-between items-center">
                        <div className="flex items-center gap-4">
                           <img src={app.iconUrl} alt={app.title} className="w-12 h-12 rounded-full"/>
                            <div>
                               <p className="font-bold">{app.title}</p>
                               <p className="text-sm text-slate-400">{app.description.substring(0, 80)}...</p>
                           </div>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => handleOpenModal(app)} className="bg-slate-600 hover:bg-slate-700 text-white py-1 px-3 rounded-md">Edit</button>
                            <button onClick={() => deleteApp(app.id)} className="bg-red-600 hover:bg-red-700 text-white py-1 px-3 rounded-md">Delete</button>
                        </div>
                    </div>
                ))}
            </div>
            <AppFormModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onSubmit={handleSubmit}
                initialData={editingApp}
            />
        </div>
    );
};

export default AppManagement;
