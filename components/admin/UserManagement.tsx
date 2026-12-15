
import React from 'react';
import { useUsers } from '../../hooks/useUsers';
import { User } from '../../types';

const statusColors: { [key in User['status']]: string } = {
    'Active': 'bg-green-500/20 text-green-400',
    'Past Due': 'bg-yellow-500/20 text-yellow-400',
    'Canceled': 'bg-red-500/20 text-red-400',
};

const UserManagement: React.FC = () => {
    const { users, updateUserStatus } = useUsers();

    const handleStatusChange = (id: string, newStatus: User['status']) => {
        updateUserStatus(id, newStatus);
    };

    return (
        <div className="bg-slate-800/50 p-6 rounded-lg">
            <h3 className="text-2xl font-bold mb-4 text-cyan-400">User Management</h3>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-slate-700 text-slate-400">
                            <th className="p-3">Name</th>
                            <th className="p-3">Email</th>
                            <th className="p-3">Plan</th>
                            <th className="p-3">Status</th>
                            <th className="p-3 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id} className="border-b border-slate-800 hover:bg-slate-800">
                                <td className="p-3">{user.name}</td>
                                <td className="p-3">{user.email}</td>
                                <td className="p-3">{user.plan}</td>
                                <td className="p-3">
                                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusColors[user.status]}`}>
                                        {user.status}
                                    </span>
                                </td>
                                <td className="p-3">
                                    <select
                                        value={user.status}
                                        onChange={(e) => handleStatusChange(user.id, e.target.value as User['status'])}
                                        className="bg-slate-700 border border-slate-600 rounded-md py-1 px-2 text-slate-200 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500"
                                    >
                                        <option value="Active">Active</option>
                                        <option value="Past Due">Past Due</option>
                                        <option value="Canceled">Canceled</option>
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

export default UserManagement;
