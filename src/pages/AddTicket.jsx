import React from 'react';
import Navbar from '../components/layout/Navbar';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

const AddTicket = () => {
  return (
    <div className="bg-background min-h-screen pb-8">
      <Navbar title="Add New Ticket" />
      <main className="px-6 py-6 flex flex-col gap-6">
        <Input label="Subject *" placeholder="Enter ticket subject" />
        
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-montserrat font-medium text-gray-700 ml-1">Description *</label>
          <textarea 
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary h-32"
            placeholder="Describe the issue in detail"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-montserrat font-medium text-gray-700 ml-1">Category *</label>
          <select className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-primary/20">
            <option>Select category</option>
            <option>Email</option>
            <option>Hardware</option>
            <option>Software</option>
            <option>Network</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-montserrat font-medium text-gray-700 ml-1">Priority *</label>
          <div className="flex gap-3">
            {['Low', 'Medium', 'High'].map(p => (
              <button key={p} className="flex-1 py-3 rounded-xl border border-gray-100 font-montserrat font-bold text-xs text-gray-500 hover:bg-primary/5 hover:border-primary/20">
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-montserrat font-medium text-gray-700 ml-1">Attachments</label>
          <div className="border-2 border-dashed border-gray-100 rounded-xl p-6 flex flex-col items-center justify-center gap-2 bg-surface">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
            <span className="text-xs font-poppins text-gray-400">Add attachments</span>
          </div>
        </div>

        <Button className="mt-4 py-4 shadow-lg shadow-primary/25">Submit Ticket</Button>
      </main>
    </div>
  );
};

export default AddTicket;
