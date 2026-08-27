import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../components/layout/Sidebar';
import BottomNav from '../components/layout/BottomNav';

const Notifications = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const notifications = [
    { id: 1, title: 'New ticket #IT-1025 created', time: '2 minutes ago', type: 'ticket', unread: true, description: 'John Doe submitted: Cannot access email' },
    { id: 2, title: 'Task "Setup VPN" updated', time: '15 minutes ago', type: 'task', unread: true, description: 'Priority changed to High by Admin' },
    { id: 3, title: 'Asset Dell Laptop assigned', time: '2 hours ago', type: 'asset', unread: false, description: 'Assigned to Sarah Smith' },
    { id: 4, title: 'Ticket #IT-1022 resolved', time: '3 hours ago', type: 'ticket', unread: false, description: 'Software installation completed' },
    { id: 5, title: 'Security update available', time: '1 day ago', type: 'system', unread: false, description: 'System patch v2.4.1 ready for install' },
    { id: 6, title: 'New comment on ticket #IT-1024', time: '1 day ago', type: 'ticket', unread: false, description: 'Sarah: I have attached the logs' }
  ];

  const getIcon = (type) => {
    switch (type) {
      case 'ticket': return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path></svg>;
      case 'task': return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>;
      case 'asset': return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>;
      default: return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>;
    }
  };

  return (
    <div className="bg-background min-h-screen pb-32">
      <nav className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 bg-surface/80 backdrop-blur-md border-b border-gray-100">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/dashboard')} className="p-2 -ml-2 text-gray-600 active:scale-90 transition-transform">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
          </button>
          <h1 className="text-xl font-cinzel font-bold text-gray-900">Notifications</h1>
        </div>
        <button onClick={() => setSidebarOpen(true)} className="p-2 text-gray-600 active:scale-90 transition-transform">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
        </button>
      </nav>

      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <main className="px-6 py-6">
        <div className="flex flex-col gap-4">
          {notifications.map((notif, idx) => (
            <motion.div 
              key={notif.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`p-5 rounded-3xl border transition-all ${notif.unread ? 'bg-primary/5 border-primary/10' : 'bg-surface border-gray-100'}`}
            >
              <div className="flex gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${notif.unread ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-gray-100 text-gray-400'}`}>
                  {getIcon(notif.type)}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className={`text-sm font-montserrat leading-tight mr-2 ${notif.unread ? 'font-bold text-gray-900' : 'font-semibold text-gray-600'}`}>
                      {notif.title}
                    </h4>
                    {notif.unread && <div className="w-2 h-2 bg-primary rounded-full mt-1 flex-shrink-0" />}
                  </div>
                  <p className="text-xs font-poppins text-gray-500 mb-2 leading-snug">{notif.description}</p>
                  <span className="text-[10px] font-poppins font-bold text-gray-400 uppercase tracking-widest">{notif.time}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
      <BottomNav activeTab="profile" />
    </div>
  );
};

export default Notifications;
