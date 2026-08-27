import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import BottomNav from '../components/layout/BottomNav';
import StatCard from '../components/shared/StatCard';
import ActivityFeed from '../features/dashboard/ActivityFeed';
import Badge from '../components/common/Badge';

const Dashboard = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  const servers = [
    { name: 'DB-Main', status: 'Online', cpu: '24%' },
    { name: 'Web-Alpha', status: 'Online', cpu: '12%' },
    { name: 'Backup', status: 'Warning', cpu: '88%' }
  ];

  const software = [
    { name: 'Adobe CC', usage: 75, total: 100 },
    { name: 'MS 365', usage: 148, total: 150 }
  ];

  const articles = [
    { title: 'Reset VPN Credentials', cat: 'Security' },
    { title: 'Outlook 365 Fix', cat: 'Email' }
  ];

  const activities = [
    { user: 'Admin', action: 'created', target: 'Ticket #IT-1025', time: '2 min ago', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path></svg> },
    { user: 'Sarah', action: 'updated', target: 'Setup VPN', time: '15 min ago', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg> },
    { user: 'System', action: 'completed', target: 'Cloud Backup', time: '45 min ago', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg> },
    { user: 'John', action: 'assigned', target: 'MacBook Pro #224', time: '2 hours ago', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg> }
  ];

  return (
    <div className="bg-background min-h-screen pb-32">
      <Navbar onMenuClick={() => setSidebarOpen(true)} />
      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <motion.main 
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="px-6 py-6 flex flex-col gap-8"
      >
        <motion.div variants={itemVariants}>
          <h2 className="text-2xl font-cinzel font-bold text-gray-900 leading-tight">Hello, Syed Kousar Fatima👋</h2>
          <p className="font-poppins text-sm text-gray-500">System Status: <span className="text-success font-bold">Optimal</span></p>
        </motion.div>

        <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
          <StatCard 
            label="Open Tickets" 
            value="28" 
            trend="12" 
            trendUp={true} 
            icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path></svg>} 
          />
          <StatCard 
            label="In Progress" 
            value="15" 
            trend="8" 
            trendUp={true} 
            icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>} 
          />
          <StatCard 
            label="Tasks Due" 
            value="09" 
            trend="5" 
            trendUp={false} 
            icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>} 
          />
          <StatCard 
            label="Assets" 
            value="128" 
            trend="15" 
            trendUp={true} 
            icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>} 
          />
        </motion.div>

        <motion.div 
          variants={itemVariants}
          onClick={() => navigate('/server-status')}
          className="bg-primary/5 border border-primary/10 p-5 rounded-3xl flex items-center justify-between cursor-pointer active:scale-[0.98] transition-transform"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>
            </div>
            <div>
              <h4 className="font-montserrat font-bold text-sm text-gray-900">Server Health</h4>
              <p className="text-[10px] font-poppins text-gray-500">4 Servers Online • 1 Warning</p>
            </div>
          </div>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary"><polyline points="9 18 15 12 9 6"></polyline></svg>
        </motion.div>

        <motion.section variants={itemVariants} className="flex flex-col gap-3">
          <div className="flex justify-between items-center px-1">
            <h3 className="font-cinzel font-bold text-gray-400 text-[10px] uppercase tracking-widest">Server Status</h3>
            <button onClick={() => navigate('/server-status')} className="text-[10px] font-montserrat font-bold text-primary uppercase tracking-wider">View All</button>
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            {servers.map((server, i) => (
              <div key={i} className="bg-surface min-w-[140px] p-4 rounded-3xl border border-gray-100 shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-montserrat font-bold text-xs text-gray-900">{server.name}</span>
                  <div className={`w-2 h-2 rounded-full ${server.status === 'Online' ? 'bg-success' : 'bg-warning'}`} />
                </div>
                <p className="text-[10px] font-poppins text-gray-400 uppercase font-bold">CPU: <span className="text-gray-700">{server.cpu}</span></p>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section variants={itemVariants} className="flex flex-col gap-3">
          <div className="flex justify-between items-center px-1">
            <h3 className="font-cinzel font-bold text-gray-400 text-[10px] uppercase tracking-widest">Software Inventory</h3>
            <button onClick={() => navigate('/software-inventory')} className="text-[10px] font-montserrat font-bold text-primary uppercase tracking-wider">Manage</button>
          </div>
          <div className="bg-surface rounded-3xl border border-gray-100 p-5 shadow-sm space-y-4">
            {software.map((sw, i) => (
              <div key={i}>
                <div className="flex justify-between text-[11px] font-montserrat font-bold text-gray-700 mb-1.5">
                  <span>{sw.name}</span>
                  <span>{sw.usage}/{sw.total}</span>
                </div>
                <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: `${(sw.usage / sw.total) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section variants={itemVariants} className="flex flex-col gap-3">
          <div className="flex justify-between items-center px-1">
            <h3 className="font-cinzel font-bold text-gray-400 text-[10px] uppercase tracking-widest">Knowledge Base</h3>
            <button onClick={() => navigate('/knowledge-base')} className="text-[10px] font-montserrat font-bold text-primary uppercase tracking-wider">Explore</button>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {articles.map((art, i) => (
              <div key={i} onClick={() => navigate('/knowledge-base')} className="bg-surface p-4 rounded-2xl border border-gray-100 flex items-center justify-between group active:scale-[0.98] transition-all cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/5 text-primary rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
                  </div>
                  <div>
                    <p className="font-montserrat font-bold text-xs text-gray-800">{art.title}</p>
                    <p className="text-[9px] font-poppins text-gray-400 uppercase font-bold tracking-widest">{art.cat}</p>
                  </div>
                </div>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-300 group-hover:text-primary transition-colors"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.div variants={itemVariants} className="flex flex-col gap-3">
          <h3 className="font-cinzel font-bold text-gray-400 text-[10px] uppercase tracking-widest ml-1">Quick Actions</h3>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'New Ticket', path: '/add-ticket', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg> },
              { label: 'Tasks', path: '/tasks', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg> },
              { label: 'Assets', path: '/assets', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg> }
            ].map((action, i) => (
              <button 
                key={i} 
                onClick={() => navigate(action.path)}
                className="bg-white border border-gray-100 p-4 rounded-2xl flex flex-col items-center gap-2 shadow-sm hover:border-primary/30 transition-colors active:scale-95"
              >
                <div className="text-primary">{action.icon}</div>
                <span className="text-[9px] font-montserrat font-bold text-gray-500 uppercase">{action.label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <ActivityFeed activities={activities} />
        </motion.div>
      </motion.main>

      <BottomNav activeTab="dashboard" />
    </div>
  );
};

export default Dashboard;
