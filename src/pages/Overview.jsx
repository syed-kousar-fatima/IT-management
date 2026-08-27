import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import BottomNav from '../components/layout/BottomNav';

const Overview = () => {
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

  return (
    <div className="bg-background min-h-screen pb-32">
      <Navbar title="Overview" />
      
      <motion.main 
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="px-6 py-6 space-y-8"
      >
        <motion.div variants={itemVariants} className="bg-surface p-6 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-cinzel font-bold text-gray-900">Tickets Overview</h3>
            <select className="bg-gray-50 border-none rounded-lg text-xs font-montserrat font-bold px-3 py-1.5 focus:ring-0 text-gray-500">
              <option>This Week</option>
              <option>Last Week</option>
              <option>This Month</option>
            </select>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="relative w-32 h-32">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="16" fill="none" stroke="#EEF2FF" strokeWidth="3.5"></circle>
                <motion.circle 
                  cx="18" cy="18" r="16" fill="none" stroke="#4F46E5" strokeWidth="3.5" 
                  strokeDasharray="62, 100"
                  initial={{ strokeDasharray: "0, 100" }}
                  animate={{ strokeDasharray: "62, 100" }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                ></motion.circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-cinzel font-bold text-gray-900">62</span>
                <span className="text-[8px] font-montserrat font-bold text-gray-400 uppercase tracking-tighter">Total</span>
              </div>
            </div>
            
            <div className="flex-1 space-y-3">
              {[
                { label: 'Open', value: 28, color: 'bg-primary' },
                { label: 'In Progress', value: 20, color: 'bg-warning' },
                { label: 'Resolved', value: 14, color: 'bg-success' }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${item.color}`} />
                    <span className="text-[11px] font-montserrat font-medium text-gray-500">{item.label}</span>
                  </div>
                  <span className="text-xs font-poppins font-bold text-gray-800">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
          <div className="bg-surface p-5 rounded-3xl border border-gray-100 shadow-sm">
            <span className="text-[10px] font-montserrat font-bold text-gray-400 uppercase tracking-widest block mb-4">Tasks Overview</span>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-[10px] text-gray-400 font-poppins mb-1">Total Tasks</p>
                <p className="text-2xl font-cinzel font-bold text-gray-900">48</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-gray-400 font-poppins mb-1">Completed</p>
                <p className="text-2xl font-cinzel font-bold text-success">32</p>
              </div>
            </div>
          </div>
          
          <div className="bg-surface p-5 rounded-3xl border border-gray-100 shadow-sm">
            <span className="text-[10px] font-montserrat font-bold text-gray-400 uppercase tracking-widest block mb-4">Assets Summary</span>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-[10px] text-gray-400 font-poppins mb-1">Total Assets</p>
                <p className="text-2xl font-cinzel font-bold text-gray-900">128</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-gray-400 font-poppins mb-1">In Use</p>
                <p className="text-2xl font-cinzel font-bold text-primary">98</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-surface p-6 rounded-3xl border border-gray-100 shadow-sm">
          <h3 className="font-cinzel font-bold text-gray-900 mb-4">Activity Trends</h3>
          <div className="h-32 flex items-end justify-between gap-2 px-2">
            {[40, 70, 45, 90, 65, 80, 50].map((height, i) => (
              <motion.div 
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ duration: 1, delay: i * 0.1 }}
                className="w-full bg-primary/10 rounded-t-lg relative group"
              >
                <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-100 transition-opacity rounded-t-lg" />
              </motion.div>
            ))}
          </div>
          <div className="flex justify-between mt-2 px-1">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
              <span key={i} className="text-[10px] font-montserrat font-bold text-gray-400 w-full text-center">{day}</span>
            ))}
          </div>
        </motion.div>
      </motion.main>

      <BottomNav activeTab="dashboard" />
    </div>
  );
};

export default Overview;
