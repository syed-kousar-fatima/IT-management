import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';

const TaskDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const task = {
    id: id || 1,
    title: 'Server Migration - Phase 1',
    description: 'Migrate all legacy user data from the local on-premise server to the new AWS instance. Ensure data integrity and verify permissions after transfer.',
    priority: 'High',
    status: 'In Progress',
    assignee: 'John Doe',
    dueDate: 'Today, 6:00 PM',
    category: 'Infrastructure',
    checklist: [
      { id: 1, text: 'Backup local server data', completed: true },
      { id: 2, text: 'Configure AWS S3 buckets', completed: true },
      { id: 3, text: 'Run migration script', completed: false },
      { id: 4, text: 'Verify checksums', completed: false }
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
          <h1 className="text-xl font-cinzel font-bold text-gray-900">Task Details</h1>
        </div>
      </nav>

      <motion.main 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="px-6 py-6"
      >
        <div className="bg-surface rounded-3xl p-6 border border-gray-100 shadow-sm mb-6">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-xl font-montserrat font-bold text-gray-900 leading-tight flex-1 mr-4">{task.title}</h2>
            <Badge variant="warning">{task.status}</Badge>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-gray-50 p-3 rounded-2xl">
              <span className="text-[9px] font-montserrat font-bold text-gray-400 uppercase block mb-1">Priority</span>
              <p className="text-xs font-poppins font-bold text-danger">{task.priority}</p>
            </div>
            <div className="bg-gray-50 p-3 rounded-2xl">
              <span className="text-[9px] font-montserrat font-bold text-gray-400 uppercase block mb-1">Due Date</span>
              <p className="text-xs font-poppins font-bold text-gray-700">{task.dueDate}</p>
            </div>
          </div>

          <div className="mb-8">
            <h4 className="text-[10px] font-montserrat font-bold text-gray-400 uppercase mb-2">Description</h4>
            <p className="font-poppins text-sm text-gray-600 leading-relaxed">{task.description}</p>
          </div>

          <div>
            <h4 className="text-[10px] font-montserrat font-bold text-gray-400 uppercase mb-4">Checklist</h4>
            <div className="space-y-3">
              {task.checklist.map(item => (
                <div key={item.id} className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${item.completed ? 'bg-success border-success text-white' : 'border-gray-300'}`}>
                    {item.completed && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>}
                  </div>
                  <span className={`text-sm font-poppins ${item.completed ? 'text-gray-400 line-through' : 'text-gray-700'}`}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <Button className="w-full py-4 shadow-lg shadow-primary/20">Mark as Completed</Button>
          <Button variant="secondary" className="w-full py-4 text-gray-600 border border-gray-100">Edit Task</Button>
        </div>
      </motion.main>
    </div>
  );
};

export default TaskDetails;
