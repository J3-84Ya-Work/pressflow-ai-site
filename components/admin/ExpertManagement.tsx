
import React, { useState } from 'react';
import { useExperts } from '../../hooks/useExperts';
import { Expert } from '../../types';
import ExpertFormModal from './ExpertFormModal';

const ExpertManagement: React.FC = () => {
    const { experts, addExpert, updateExpert, deleteExpert } = useExperts();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingExpert, setEditingExpert] = useState<Expert | null>(null);

    const handleOpenModal = (expert?: Expert) => {
        setEditingExpert(expert || null);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingExpert(null);
    };
    
    const handleSubmit = (expertData: Omit<Expert, 'id'> | Expert) => {
        if ('id' in expertData) {
            updateExpert(expertData);
        } else {
            addExpert(expertData as Omit<Expert, 'id'>);
        }
        handleCloseModal();
    };

    return (
        <div className="bg-slate-800/50 p-6 rounded-lg">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold text-cyan-400">Expert Management</h3>
                <button onClick={() => handleOpenModal()} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md button-glow">
                    Add New Expert
                </button>
            </div>
            <div className="space-y-4">
                {experts.map(expert => (
                    <div key={expert.id} className="bg-slate-800 p-4 rounded-lg flex justify-between items-center">
                        <div className="flex items-center gap-4">
                           <img src={expert.photoUrl} alt={expert.name} className="w-12 h-12 rounded-full"/>
                            <div>
                               <p className="font-bold">{expert.name}</p>
                               <p className="text-sm text-slate-400">{expert.specialty}</p>
                           </div>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => handleOpenModal(expert)} className="bg-slate-600 hover:bg-slate-700 text-white py-1 px-3 rounded-md">Edit</button>
                            <button onClick={() => deleteExpert(expert.id)} className="bg-red-600 hover:bg-red-700 text-white py-1 px-3 rounded-md">Delete</button>
                        </div>
                    </div>
                ))}
            </div>
            <ExpertFormModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onSubmit={handleSubmit}
                initialData={editingExpert}
            />
        </div>
    );
};

export default ExpertManagement;
