import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import BottomNav from '../components/layout/BottomNav';

const Settings = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const sections = [
    {
      title: 'General',
      items: [
        { label: 'Profile Settings', sub: 'Update your personal info' },
        { label: 'App Preferences', sub: 'Dark mode, Language' },
        { label: 'Notifications', sub: 'Configure alert types' }
      ]
    },
    {
      title: 'Security',
      items: [
        { label: 'Change Password', sub: 'Last changed 3 months ago' },
        { label: 'Two-Factor Authentication', sub: 'Currently: Enabled' }
      ]
    },
    {
      title: 'Support',
      items: [
        { label: 'Help Center', sub: 'FAQs and Documentation' },
        { label: 'About IT Manager', sub: 'Version 2.4.1-stable' }
      ]
    }
  ];

  return (
    <div className="bg-background min-h-screen pb-32">
      <nav className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 bg-surface/80 backdrop-blur-md border-b border-gray-100">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600 active:scale-90 transition-transform">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
          </button>
          <h1 className="text-xl font-cinzel font-bold text-gray-900">Settings</h1>
        </div>
        <button onClick={() => setSidebarOpen(true)} className="p-2 text-gray-600 active:scale-90 transition-transform">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
        </button>
      </nav>

      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <main className="px-6 py-6 flex flex-col gap-8">
        {sections.map((section, idx) => (
          <div key={idx} className="flex flex-col gap-3">
            <h3 className="font-cinzel font-bold text-[10px] uppercase tracking-[0.2em] text-gray-400 ml-1">
              {section.title}
            </h3>
            <div className="bg-surface rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden">
              {section.items.map((item, i) => (
                <button 
                  key={i} 
                  className={`w-full flex items-center justify-between p-5 text-left transition-colors hover:bg-gray-50 active:bg-gray-100 ${i !== section.items.length - 1 ? 'border-b border-gray-50' : ''}`}
                >
                  <div className="flex flex-col">
                    <span className="font-montserrat font-bold text-sm text-gray-800">{item.label}</span>
                    <span className="font-poppins text-[10px] text-gray-400 font-medium mt-0.5">{item.sub}</span>
                  </div>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-gray-300"><polyline points="9 18 15 12 9 6"></polyline></svg>
                </button>
              ))}
            </div>
          </div>
        ))}
        
        <div className="mt-4 px-1 text-center">
          <p className="text-[10px] font-poppins font-bold text-gray-300 uppercase tracking-widest">Powered by IT Solutions Inc.</p>
        </div>
      </main>

      <BottomNav activeTab="profile" />
    </div>
  );
};

export default Settings;
