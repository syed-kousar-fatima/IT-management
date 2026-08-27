import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';

const TicketDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const ticketData = {
    id: id || 'IT-1025',
    title: 'Cannot access email',
    description: 'I am unable to access my work email since this morning. It shows a connection timeout error whenever I try to log in. This is urgent as I have several client meetings today.',
    userName: 'John Doe',
    priority: 'High',
    status: 'Open',
    category: 'Email Services',
    createdAt: 'Aug 27, 2026 • 10:30 AM',
    assignedTo: 'IT Support Team'
  };

  return (
    <div className="bg-background min-h-screen pb-10">
      <Navbar title="Ticket Details" />
      
      <motion.main 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="px-6 py-6"
      >
        <div className="bg-surface rounded-3xl p-6 border border-gray-100 shadow-sm mb-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <span className="text-[10px] font-montserrat font-bold text-gray-400 uppercase tracking-widest block mb-1">#{ticketData.id}</span>
              <h2 className="text-xl font-montserrat font-bold text-gray-900 leading-tight">{ticketData.title}</h2>
            </div>
            <Badge variant={ticketData.status === 'Open' ? 'info' : 'success'}>{ticketData.status}</Badge>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="text-[10px] font-montserrat font-bold text-gray-400 uppercase mb-2">Description</h4>
              <p className="font-poppins text-sm text-gray-600 leading-relaxed bg-gray-50 p-4 rounded-2xl border border-gray-100/50">
                {ticketData.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-y-6 pt-4">
              <div>
                <span className="text-[10px] font-montserrat font-bold text-gray-400 uppercase block mb-1">Priority</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-danger" />
                  <p className="text-sm font-poppins font-bold text-gray-700">{ticketData.priority}</p>
                </div>
              </div>
              <div>
                <span className="text-[10px] font-montserrat font-bold text-gray-400 uppercase block mb-1">Category</span>
                <p className="text-sm font-poppins font-bold text-gray-700">{ticketData.category}</p>
              </div>
              <div>
                <span className="text-[10px] font-montserrat font-bold text-gray-400 uppercase block mb-1">Created On</span>
                <p className="text-xs font-poppins font-medium text-gray-500">{ticketData.createdAt}</p>
              </div>
              <div>
                <span className="text-[10px] font-montserrat font-bold text-gray-400 uppercase block mb-1">Assigned To</span>
                <p className="text-sm font-poppins font-bold text-primary">{ticketData.assignedTo}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <Button variant="primary" className="w-full py-4 shadow-lg shadow-primary/20">Update Status</Button>
          <Button variant="secondary" className="w-full py-4 text-gray-600 border border-gray-100">Add Comment</Button>
          <button 
            onClick={() => navigate(-1)}
            className="mt-4 text-xs font-montserrat font-bold text-gray-400 uppercase tracking-widest text-center"
          >
            Back to List
          </button>
        </div>
      </motion.main>
    </div>
  );
};

export default TicketDetails;
