import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Avatar from '../common/Avatar';

const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { label: 'Dashboard', path: '/dashboard', icon: 'grid' },
    { label: 'Tickets', path: '/tickets', icon: 'ticket' },
    { label: 'Tasks', path: '/tasks', icon: 'check-square' },
    { label: 'Assets', path: '/assets', icon: 'database' },
    { label: 'Notifications', path: '/notifications', icon: 'bell' },
    { label: 'Profile', path: '/profile', icon: 'user' },
    { label: 'Settings', path: '/settings', icon: 'settings' },
  ];

  const handleNav = (path) => {
    navigate(path);
    onClose();
  };

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      <aside className={`fixed top-0 left-0 h-full w-72 bg-surface z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 bg-primary text-white">
          <div className="flex items-center gap-4 mb-4">
            <Avatar size="lg" name="John Doe" className="border-white/20" />
            <div>
              <h2 className="font-montserrat font-bold text-lg">John Doe</h2>
              <p className="font-poppins text-xs opacity-80">IT Administrator</p>
            </div>
          </div>
        </div>

        <div className="py-4 overflow-y-auto h-[calc(100%-140px)]">
          {menuItems.map((item, idx) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={idx}
                onClick={() => handleNav(item.path)}
                className={`w-full flex items-center gap-4 px-6 py-3.5 transition-colors ${
                  isActive ? 'text-primary bg-primary/5 font-bold' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span className="w-5 h-5 opacity-70">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  </svg>
                </span>
                <span className="font-montserrat text-sm">{item.label}</span>
              </button>
            );
          })}
          
          <div className="mt-4 pt-4 border-t border-gray-100">
            <button 
              onClick={() => handleNav('/login')}
              className="w-full flex items-center gap-4 px-6 py-3.5 text-danger hover:bg-danger/5 transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
              </svg>
              <span className="font-montserrat text-sm font-bold">Log Out</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
