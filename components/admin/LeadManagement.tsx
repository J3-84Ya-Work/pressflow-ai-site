
import React from 'react';
import { useLeads } from '../../hooks/useLeads';
import { Lead } from '../../types';

const statusColors: { [key in Lead['status']]: string } = {
    'New': 'bg-blue-500/20 text-blue-400',
    'Contacted': 'bg-yellow-500/20 text-yellow-400',
    'Closed': 'bg-green-500/20 text-green-400',
};

const LeadManagement: React.FC = () => {
    const { leads, updateLeadStatus } = useLeads();

    return (
        <div className="bg-slate-800/50 p-6 rounded-lg">
            <h3 className="text-2xl font-bold mb-4 text-cyan-400">Lead Management</h3>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-slate-700 text-slate-400">
                            <th className="p-3">Date</th>
                            <th className="p-3">Name</th>
                            <th className="p-3">Contact</th>
                            <th className="p-3">Requirements</th>
                            <th className="p-3">Status</th>
                            <th className="p-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {leads.map(lead => (
                            <tr key={lead.id} className="border-b border-slate-800 hover:bg-slate-800">
                                <td className="p-3 text-sm">{new Date(lead.createdAt).toLocaleDateString()}</td>
                                <td className="p-3">{lead.name}</td>
                                <td className="p-3">{lead.contact}</td>
                                <td className="p-3 max-w-sm truncate">{lead.requirements}</td>
                                <td className="p-3">
                                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusColors[lead.status]}`}>
                                        {lead.status}
                                    </span>
                                </td>
                                <td className="p-3">
                                    <select
                                        value={lead.status}
                                        onChange={(e) => updateLeadStatus(lead.id, e.target.value as Lead['status'])}
                                        className="bg-slate-700 border border-slate-600 rounded-md py-1 px-2 text-slate-200 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500"
                                    >
                                        <option value="New">New</option>
                                        <option value="Contacted">Contacted</option>
                                        <option value="Closed">Closed</option>
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default LeadManagement;
