
import React, { useState } from 'react';

interface LeadFormProps {
  onSubmit: (name: string, contact: string) => void;
}

const LeadForm: React.FC<LeadFormProps> = ({ onSubmit }) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && contact) {
      onSubmit(name, contact);
    }
  };

  return (
    <div className="bg-slate-800 rounded-lg p-4 my-2 border border-slate-700">
      <h4 className="font-bold text-slate-200 mb-2">Let's Discuss a Custom Solution</h4>
      <p className="text-sm text-slate-400 mb-4">Please provide your details, and one of our solution architects will contact you shortly.</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-300">Full Name</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 block w-full bg-slate-900 border border-slate-600 rounded-md py-2 px-3 text-slate-200 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500"
            required
          />
        </div>
        <div>
          <label htmlFor="contact" className="block text-sm font-medium text-slate-300">Email or Phone</label>
          <input
            type="text"
            id="contact"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            className="mt-1 block w-full bg-slate-900 border border-slate-600 rounded-md py-2 px-3 text-slate-200 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md transition-colors button-glow"
        >
          Submit Inquiry
        </button>
      </form>
    </div>
  );
};

export default LeadForm;
