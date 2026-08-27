import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../components/layout/Sidebar';
import BottomNav from '../components/layout/BottomNav';
import TicketFilters from '../features/tickets/TicketFilters';
import TicketItem from '../components/shared/TicketItem';

const TicketList = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [filter, setFilter] = useState('All');
  const navigate = useNavigate();
  
  const allTickets = [
    { id: 'IT-1025', title: 'Cannot access email', userName: 'John Doe', priority: 'High', status: 'Open' },
    { id: 'IT-1024', title: 'VPN connection issue', userName: 'Sarah Smith', priority: 'Medium', status: 'In Progress' },
    { id: 'IT-1023', title: 'System running slow', userName: 'Mike Johnson', priority: 'High', status: 'Open' },
    { id: 'IT-1022', title: 'Software installation', userName: 'Emily Davis', priority: 'Low', status: 'Resolved' },
    { id: 'IT-1021', title: 'Printer not working', userName: 'David Brown', priority: 'Medium', status: 'Resolved' },
    { id: 'IT-1020', title: 'Blue screen error', userName: 'Chris Wilson', priority: 'High', status: 'In Progress' },
    { id: 'IT-1019', title: 'Network latency in Room 302', userName: 'Alice Green', priority: 'Medium', status: 'Open' },
    { id: 'IT-1018', title: 'New workstation setup', userName: 'Robert King', priority: 'Low', status: 'In Progress' }
  ];

  const filteredTickets = filter === 'All' 
    ? allTickets 
    : allTickets.filter(ticket => ticket.status === filter);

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
          <h1 className="text-xl font-cinzel font-bold text-gray-900">Tickets</h1>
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
        <div className="flex items-center justify-between">
          <div className="relative flex-1 mr-4">
            <input 
              type="text" 
              placeholder="Search tickets..." 
              className="w-full bg-surface border border-gray-100 rounded-2xl py-4 pl-12 pr-4 text-sm font-poppins focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            />
            <svg className="absolute left-4 top-4 text-gray-400" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>
          <button 
            onClick={() => navigate('/add-ticket')}
            className="bg-primary text-white p-3.5 rounded-2xl shadow-lg shadow-primary/20 active:scale-95 transition-transform"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </button>
        </div>

        <TicketFilters activeFilter={filter} onFilterChange={setFilter} />

        <div className="flex flex-col">
          <AnimatePresence mode="popLayout">
            {filteredTickets.map((ticket) => (
              <motion.div
                key={ticket.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                layout
              >
                <TicketItem ticket={ticket} />
              </motion.div>
            ))}
          </AnimatePresence>
          
          {filteredTickets.length === 0 && (
            <div className="py-20 text-center">
              <p className="font-poppins text-gray-400 text-sm italic">No {filter.toLowerCase()} tickets found.</p>
            </div>
          )}
        </div>
      </main>

      <BottomNav activeTab="tickets" />
    </div>
  );
};

export default TicketList;
