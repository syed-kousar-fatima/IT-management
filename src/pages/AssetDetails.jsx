import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';

const AssetDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const asset = {
    id: id || 'AST-9021',
    name: 'Dell Latitude 5420',
    type: 'Laptop',
    status: 'In Use',
    user: 'John Doe',
    department: 'Software Engineering',
    purchaseDate: 'Jan 12, 2024',
    warrantyUntil: 'Jan 12, 2027',
    specs: {
      processor: 'Intel Core i7-1185G7',
      ram: '16GB DDR4',
      storage: '512GB NVMe SSD',
      os: 'Windows 11 Pro'
    },
    history: [
      { date: 'Aug 15, 2026', event: 'Software Update', note: 'OS Patch applied' },
      { date: 'Jan 12, 2024', event: 'Asset Assigned', note: 'Assigned to John Doe' }
    ]
  };

  return (
    <div className="bg-background min-h-screen pb-10">
      <nav className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 bg-surface/80 backdrop-blur-md border-b border-gray-100">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600 active:scale-90 transition-transform">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </button>
          <h1 className="text-xl font-cinzel font-bold text-gray-900">Asset Info</h1>
        </div>
      </nav>

      <motion.main 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="px-6 py-6"
      >
        <div className="bg-surface rounded-3xl p-6 border border-gray-100 shadow-sm mb-6">
          <div className="flex flex-col items-center mb-8">
            <div className="w-20 h-20 bg-primary/5 rounded-3xl flex items-center justify-center text-primary mb-4">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                <line x1="8" y1="21" x2="16" y2="21"></line>
                <line x1="12" y1="17" x2="12" y2="21"></line>
              </svg>
            </div>
            <h2 className="text-xl font-montserrat font-bold text-gray-900">{asset.name}</h2>
            <p className="text-[10px] font-montserrat font-bold text-gray-400 uppercase tracking-widest mt-1">{asset.id}</p>
            <Badge variant="success" className="mt-3">{asset.status}</Badge>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="text-[10px] font-montserrat font-bold text-gray-400 uppercase mb-3 border-b border-gray-50 pb-2">User Information</h4>
              <div className="flex justify-between items-center">
                <span className="text-sm font-poppins text-gray-500">Current User</span>
                <span className="text-sm font-poppins font-bold text-gray-900">{asset.user}</span>
              </div>
            </div>

            <div>
              <h4 className="text-[10px] font-montserrat font-bold text-gray-400 uppercase mb-3 border-b border-gray-50 pb-2">Specifications</h4>
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(asset.specs).map(([key, value]) => (
                  <div key={key}>
                    <span className="text-[9px] font-montserrat font-bold text-gray-400 capitalize block">{key}</span>
                    <p className="text-xs font-poppins font-bold text-gray-700">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-[10px] font-montserrat font-bold text-gray-400 uppercase mb-3 border-b border-gray-50 pb-2">Timeline</h4>
              <div className="space-y-4">
                {asset.history.map((log, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                    <div>
                      <p className="text-xs font-montserrat font-bold text-gray-800">{log.event}</p>
                      <p className="text-[10px] font-poppins text-gray-400">{log.date} • {log.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <Button className="flex-1 py-4 shadow-lg shadow-primary/20">Maintenance</Button>
          <Button variant="secondary" className="flex-1 py-4 text-gray-600 border border-gray-100">Reassign</Button>
        </div>
      </motion.main>
    </div>
  );
};

export default AssetDetails;
