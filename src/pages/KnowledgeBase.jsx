import React from 'react';
import Navbar from '../components/layout/Navbar';
import BottomNav from '../components/layout/BottomNav';

const KnowledgeBase = () => {
  const articles = [
    { title: 'Resetting VPN Credentials', category: 'Security', reads: '1.2k', time: '5 min read' },
    { title: 'Configuring Outlook 365', category: 'Email', reads: '850', time: '3 min read' },
    { title: 'Network Troubleshooting 101', category: 'Network', reads: '2.4k', time: '10 min read' },
    { title: 'New Employee IT Onboarding', category: 'General', reads: '500', time: '15 min read' }
  ];

  return (
    <div className="bg-background min-h-screen pb-24">
      <Navbar title="Knowledge Base" />
      <main className="px-6 py-6 flex flex-col gap-6">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search for solutions..." 
            className="w-full bg-surface border border-gray-100 rounded-2xl py-4 pl-12 pr-4 text-sm font-poppins shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          <svg className="absolute left-4 top-4 text-gray-400" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {['Hardware', 'Software', 'Security', 'Network'].map((cat) => (
            <button key={cat} className="bg-surface p-4 rounded-2xl border border-gray-100 text-center font-montserrat font-bold text-xs text-gray-600 hover:text-primary hover:border-primary transition-all">
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 mt-2">
          <h3 className="font-cinzel font-bold text-gray-900">Popular Articles</h3>
          {articles.map((article, idx) => (
            <div key={idx} className="bg-surface p-4 rounded-2xl border border-gray-100 flex justify-between items-center group cursor-pointer hover:border-primary/30 transition-all">
              <div>
                <span className="text-[10px] font-bold text-primary uppercase mb-1 block">{article.category}</span>
                <h4 className="font-montserrat font-bold text-sm text-gray-800">{article.title}</h4>
                <div className="flex gap-3 mt-1">
                  <span className="text-[10px] text-gray-400 font-poppins">{article.reads} reads</span>
                  <span className="text-[10px] text-gray-400 font-poppins">{article.time}</span>
                </div>
              </div>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-300 group-hover:text-primary transition-colors"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </div>
          ))}
        </div>
      </main>
      <BottomNav activeTab="more" />
    </div>
  );
};

export default KnowledgeBase;
