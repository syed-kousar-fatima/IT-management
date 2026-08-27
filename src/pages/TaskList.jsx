import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../components/layout/Sidebar';
import BottomNav from '../components/layout/BottomNav';

const TaskList = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [filter, setFilter] = useState('All');
  const navigate = useNavigate();

  const tasks = [
    { id: 1, title: 'Server Migration - Phase 1', priority: 'High', assignee: 'John Doe', dueDate: 'Today', status: 'Pending', isOverdue: true },
    { id: 2, title: 'Firewall Rule Update', priority: 'High', assignee: 'Security Team', dueDate: 'Today', status: 'In Progress', isOverdue: false },
    { id: 3, title: 'Database Backup Verification', priority: 'Medium', assignee: 'Sarah Smith', dueDate: 'Tomorrow', status: 'Pending', isOverdue: false },
    { id: 4, title: 'New Hire Laptop Setup', priority: 'Low', assignee: 'IT Support', dueDate: 'Aug 29, 2026', status: 'Completed', isOverdue: false },
    { id: 5, title: 'SSL Certificate Renewal', priority: 'High', assignee: 'Web Admin', dueDate: 'Aug 30, 2026', status: 'Pending', isOverdue: false },
    { id: 6, title: 'Office Wi-Fi Optimization', priority: 'Medium', assignee: 'Network Team', dueDate: 'Sep 01, 2026', status: 'Pending', isOverdue: false },
    { id: 7, title: 'Monthly Security Audit', priority: 'Low', assignee: 'Compliance', dueDate: 'Sep 05, 2026', status: 'Pending', isOverdue: false }
  ];

  const filteredTasks = filter === 'All' 
    ? tasks 
    : filter === 'Completed' 
      ? tasks.filter(t => t.status === 'Completed')
      : tasks.filter(t => t.status !== 'Completed');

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
          <h1 className="text-xl font-cinzel font-bold text-gray-900">Tasks</h1>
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
        <div className="flex gap-4 border-b border-gray-100">
          {['All', 'Active', 'Completed'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`pb-3 text-sm font-montserrat font-bold transition-colors relative ${
                filter === tab ? 'text-primary' : 'text-gray-400'
              }`}
            >
              {tab}
              {filter === tab && (
                <motion.div 
                  layoutId="activeTabIndicator" 
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" 
                />
              )}
            </button>
          ))}
        </div>

        <div className="flex flex-col">
          <AnimatePresence mode="popLayout">
            {filteredTasks.map((task) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                layout
              >
                <div 
                  onClick={() => navigate(`/tasks/${task.id}`)}
                  className="bg-surface flex items-stretch gap-4 p-5 rounded-3xl border border-gray-100 mb-4 shadow-sm group hover:border-primary/30 transition-all cursor-pointer active:scale-[0.98]"
                >
                  <div className={`w-1.5 rounded-full ${
                    task.priority === 'High' ? 'bg-danger' : 
                    task.priority === 'Medium' ? 'bg-warning' : 'bg-success'
                  }`} />
                  
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-montserrat font-bold text-gray-900 text-sm leading-snug group-hover:text-primary transition-colors">
                        {task.title}
                      </h4>
                      <span className={`text-[10px] font-montserrat font-bold uppercase px-2 py-0.5 rounded ${
                        task.status === 'Completed' ? 'bg-success/10 text-success' : 'bg-gray-100 text-gray-500'
                      }`}>
                        {task.status}
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-end mt-4">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-[8px] font-bold text-primary">
                          {task.assignee.charAt(0)}
                        </div>
                        <span className="text-[10px] font-poppins font-semibold text-gray-600">{task.assignee}</span>
                      </div>
                      <div className="text-right">
                        <span className={`text-[10px] font-poppins font-bold block ${task.isOverdue ? 'text-danger' : 'text-gray-400'}`}>
                          Due {task.dueDate}
                        </span>
                        <span className="text-[9px] font-montserrat font-bold text-gray-300 uppercase tracking-tighter">
                          {task.priority} Priority
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <motion.button 
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-24 right-6 w-14 h-14 bg-primary text-white rounded-2xl shadow-xl shadow-primary/30 flex items-center justify-center z-40"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </motion.button>
      </main>

      <BottomNav activeTab="tasks" />
    </div>
  );
};

export default TaskList;
