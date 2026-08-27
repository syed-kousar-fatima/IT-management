import React from 'react';
import Navbar from '../components/layout/Navbar';
import BottomNav from '../components/layout/BottomNav';
import Badge from '../components/common/Badge';
import { motion } from 'framer-motion';

const ServerStatus = () => {
  const servers = [
    { name: 'Main Database', ip: '192.168.1.10', status: 'Online', cpu: '24%', ram: '4.2GB', uptime: '12d 4h' },
    { name: 'Web Server Alpha', ip: '192.168.1.12', status: 'Online', cpu: '12%', ram: '2.1GB', uptime: '45d 2h' },
    { name: 'Backup Storage', ip: '192.168.1.20', status: 'Warning', cpu: '88%', ram: '14.5GB', uptime: '3d 1h' },
    { name: 'Mail Gateway', ip: '192.168.1.5', status: 'Offline', cpu: '0%', ram: '0GB', uptime: '0h' }
  ];

  return (
    <div className="bg-background min-h-screen pb-24">
      <Navbar title="Network Status" />
      <main className="px-6 py-6 flex flex-col gap-6">
        <div className="bg-surface p-5 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[10px] font-montserrat font-bold text-gray-400 uppercase tracking-widest">Global Health</p>
            <h3 className="text-xl font-cinzel font-bold text-success">92% Operational</h3>
          </div>
          <div className="w-12 h-12 rounded-full border-4 border-success border-t-transparent animate-spin-slow" />
        </div>

        <div className="flex flex-col gap-4">
          {servers.map((server, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-surface p-5 rounded-2xl border border-gray-100 shadow-sm"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-montserrat font-bold text-gray-900">{server.name}</h4>
                  <p className="font-poppins text-xs text-gray-400">{server.ip}</p>
                </div>
                <Badge variant={server.status === 'Online' ? 'success' : server.status === 'Warning' ? 'warning' : 'danger'}>
                  {server.status}
                </Badge>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="bg-gray-50 p-2 rounded-lg">
                  <span className="text-[8px] font-bold text-gray-400 uppercase block">CPU Usage</span>
                  <span className="text-xs font-poppins font-bold text-gray-700">{server.cpu}</span>
                </div>
                <div className="bg-gray-50 p-2 rounded-lg">
                  <span className="text-[8px] font-bold text-gray-400 uppercase block">Memory</span>
                  <span className="text-xs font-poppins font-bold text-gray-700">{server.ram}</span>
                </div>
                <div className="bg-gray-50 p-2 rounded-lg">
                  <span className="text-[8px] font-bold text-gray-400 uppercase block">Uptime</span>
                  <span className="text-xs font-poppins font-bold text-gray-700">{server.uptime}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
      <BottomNav activeTab="assets" />
    </div>
  );
};

export default ServerStatus;
