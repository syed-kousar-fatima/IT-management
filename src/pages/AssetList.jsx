import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../components/layout/Sidebar';
import BottomNav from '../components/layout/BottomNav';
import Badge from '../components/common/Badge';

const AssetList = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('All');
  const navigate = useNavigate();

  const assets = [
    { id: 'AST-9021', name: 'Dell Latitude 5420', type: 'Laptop', user: 'John Doe', status: 'In Use', specs: '16GB RAM, 512GB SSD', icon: 'laptop' },
    { id: 'AST-4412', name: 'HP LaserJet Pro', type: 'Printer', user: 'Marketing Dept', status: 'In Use', specs: 'IP: 192.168.1.55', icon: 'printer' },
    { id: 'AST-2281', name: 'iPhone 14 Pro', type: 'Mobile', user: 'Sarah Smith', status: 'In Use', specs: '128GB, Space Black', icon: 'smartphone' },
    { id: 'AST-7763', name: 'Cisco Switch 2960', type: 'Network', user: 'IT Dept', status: 'Maintenance', specs: '24-Port Gigabit', icon: 'database' },
    { id: 'AST-1104', name: 'Windows Server 2019', type: 'Server', user: 'IT Dept', status: 'In Use', specs: '32GB RAM, 2TB RAID', icon: 'server' },
    { id: 'AST-5590', name: 'MacBook Pro 16"', type: 'Laptop', user: 'Design Team', status: 'Available', specs: 'M2 Max, 32GB RAM', icon: 'laptop' },
    { id: 'AST-3321', name: 'Logitech MX Master 3', type: 'Accessory', user: 'John Doe', status: 'In Use', specs: 'Wireless Mouse', icon: 'mouse' }
  ];

  const filteredAssets = activeTab === 'All' 
    ? assets 
    : assets.filter(asset => asset.type === activeTab || (activeTab === 'Devices' && ['Laptop', 'Mobile', 'Accessory'].includes(asset.type)));

  const getIcon = (type) => {
    switch (type) {
      case 'laptop': return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>;
      case 'printer': return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>;
      case 'smartphone': return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>;
      case 'server': return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>;
      default: return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>;
    }
  };

  return (
    <div className="bg-background min-h-screen pb-32">
      <nav className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 bg-surface/80 backdrop-blur-md border-b border-gray-100">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/dashboard')}
            className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors active:scale-90"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </button>
          <h1 className="text-xl font-cinzel font-bold text-gray-900">Assets</h1>
        </div>
        <button 
          onClick={() => setSidebarOpen(true)}
          className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors active:scale-90"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </nav>

      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <main className="px-6 py-6 flex flex-col gap-6">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search serial number or name..." 
            className="w-full bg-surface border border-gray-100 rounded-2xl py-4 pl-12 pr-4 text-sm font-poppins shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
          <svg className="absolute left-4 top-4 text-gray-400" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {['All', 'Devices', 'Server', 'Network'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-xl whitespace-nowrap text-xs font-montserrat font-bold transition-all ${
                activeTab === tab 
                  ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-105' 
                  : 'bg-surface text-gray-400 border border-gray-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <AnimatePresence mode="popLayout">
            {filteredAssets.map((asset, idx) => (
              <motion.div 
                key={asset.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2, delay: idx * 0.05 }}
                layout
                onClick={() => navigate(`/assets/${asset.id}`)}
                className="bg-surface p-5 rounded-3xl border border-gray-100 flex flex-col gap-4 shadow-sm hover:border-primary/30 transition-all group cursor-pointer active:scale-[0.98]"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    {getIcon(asset.icon)}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-montserrat font-bold text-sm text-gray-900 leading-tight">{asset.name}</h4>
                        <p className="font-poppins text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">{asset.id}</p>
                      </div>
                      <Badge variant={asset.status === 'In Use' ? 'success' : asset.status === 'Maintenance' ? 'warning' : 'info'}>
                        {asset.status}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-50">
                  <div>
                    <span className="text-[9px] font-montserrat font-bold text-gray-400 uppercase block mb-0.5">Assigned To</span>
                    <p className="text-xs font-poppins font-bold text-gray-700">{asset.user}</p>
                  </div>
                  <div>
                    <span className="text-[9px] font-montserrat font-bold text-gray-400 uppercase block mb-0.5">Specifications</span>
                    <p className="text-xs font-poppins font-medium text-gray-500 truncate">{asset.specs}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </main>

      <motion.button 
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-24 right-6 w-14 h-14 bg-primary text-white rounded-2xl shadow-xl shadow-primary/30 flex items-center justify-center z-40"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
      </motion.button>

      <BottomNav activeTab="assets" />
    </div>
  );
};

export default AssetList;
