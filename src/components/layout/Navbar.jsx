import React from 'react';
import { useNavigate } from 'react-router-dom';
import Avatar from '../common/Avatar';

const Navbar = ({ title = "Dashboard", onMenuClick }) => {
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 bg-surface/80 backdrop-blur-md border-b border-gray-100">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors active:scale-90"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
        <h1 className="text-xl font-cinzel font-bold text-gray-900">{title}</h1>
      </div>
      
      <div className="flex items-center gap-3">
        <button 
          onClick={() => navigate('/notifications')}
          className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors active:scale-90"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
          </svg>
          <span className="absolute top-2 right-2 w-2 h-2 bg-danger rounded-full border-2 border-white"></span>
        </button>
        <div 
          onClick={() => navigate('/profile')} 
          className="cursor-pointer active:scale-90 transition-transform"
        >
          <Avatar size="sm" name="Syed Kousar Fatima" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
