import React from 'react';

const TaskItem = ({ task }) => {
  const priorityColor = {
    High: 'bg-danger',
    Medium: 'bg-warning',
    Low: 'bg-success'
  };

  return (
    <div className="bg-surface flex items-stretch gap-4 p-4 rounded-2xl border border-gray-100 mb-3 shadow-sm">
      <div className={`w-1 rounded-full ${priorityColor[task.priority]}`} />
      
      <div className="flex-1">
        <div className="flex justify-between items-start mb-1">
          <h4 className="font-montserrat font-bold text-gray-900 text-sm">
            {task.title}
          </h4>
          <span className={`text-[10px] font-montserrat font-bold uppercase ${task.priority === 'High' ? 'text-danger' : 'text-gray-400'}`}>
            {task.priority}
          </span>
        </div>
        
        <div className="flex justify-between items-end">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-poppins text-gray-400">Assigned to:</span>
            <span className="text-[10px] font-poppins font-semibold text-gray-600">{task.assignee}</span>
          </div>
          <span className={`text-[10px] font-poppins font-bold ${task.isOverdue ? 'text-danger' : 'text-gray-400'}`}>
            Due {task.dueDate}
          </span>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
