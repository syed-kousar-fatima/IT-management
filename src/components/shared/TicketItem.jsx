import React from 'react';
import { useNavigate } from 'react-router-dom';
import Badge from '../common/Badge';

const TicketItem = ({ ticket }) => {
  const navigate = useNavigate();
  
  const statusColors = {
    'Open': 'info',
    'In Progress': 'warning',
    'Resolved': 'success'
  };

  return (
    <div 
      onClick={() => navigate(`/tickets/${ticket.id}`)}
      className="bg-surface p-5 rounded-[2rem] border border-gray-100 mb-4 active:scale-[0.98] transition-all shadow-sm cursor-pointer group hover:border-primary/30"
    >
      <div className="flex justify-between items-start mb-3">
        <span className="text-[10px] font-montserrat font-bold text-gray-400 uppercase tracking-widest">
          #{ticket.id}
        </span>
        <Badge variant={statusColors[ticket.status]}>
          {ticket.status}
        </Badge>
      </div>
      
      <h3 className="font-montserrat font-bold text-gray-900 text-sm mb-1 leading-snug group-hover:text-primary transition-colors">
        {ticket.title}
      </h3>
      
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary">
            {ticket.userName.charAt(0)}
          </div>
          <span className="font-poppins text-xs text-gray-500 font-medium">{ticket.userName}</span>
        </div>
        
        <div className="flex items-center gap-1.5">
          <div className={`w-1.5 h-1.5 rounded-full ${ticket.priority === 'High' ? 'bg-danger' : 'bg-warning'}`} />
          <span className="text-[10px] font-montserrat font-bold text-gray-400 uppercase">{ticket.priority} Priority</span>
        </div>
      </div>
    </div>
  );
};

export default TicketItem;
