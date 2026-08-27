import React from 'react';
import Navbar from '../components/layout/Navbar';
import BottomNav from '../components/layout/BottomNav';

const SoftwareInventory = () => {
  const software = [
    { name: 'Adobe Creative Cloud', licenses: '25/50', expiry: 'Oct 2024', version: '2024.1' },
    { name: 'Microsoft 365 Business', licenses: '148/150', expiry: 'Jan 2025', version: 'v16.0' },
    { name: 'Slack Enterprise', licenses: '150/150', expiry: 'Dec 2024', version: 'v4.33' },
    { name: 'Zoom Pro', licenses: '10/20', expiry: 'Aug 2024', version: 'v5.15' }
  ];

  return (
    <div className="bg-background min-h-screen pb-24">
      <Navbar title="Software Licenses" />
      <main className="px-6 py-6">
        <div className="flex flex-col gap-4">
          {software.map((item, idx) => (
            <div key={idx} className="bg-surface p-5 rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-montserrat font-bold text-gray-900">{item.name}</h4>
                <span className="text-[10px] font-poppins font-bold bg-gray-100 px-2 py-1 rounded text-gray-500">{item.version}</span>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between text-xs font-poppins">
                  <span className="text-gray-400">License Usage</span>
                  <span className="text-gray-700 font-bold">{item.licenses}</span>
                </div>
                <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary rounded-full" 
                    style={{ width: `${(parseInt(item.licenses.split('/')[0]) / parseInt(item.licenses.split('/')[1])) * 100}%` }}
                  />
                </div>
                <div className="flex justify-between items-center pt-2">
                  <div className="flex items-center gap-1">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                    <span className="text-[10px] text-gray-400 font-poppins">Expires: {item.expiry}</span>
                  </div>
                  <button className="text-[10px] font-bold text-primary uppercase font-montserrat">Renew</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
      <BottomNav activeTab="assets" />
    </div>
  );
};

export default SoftwareInventory;
