import React from 'react';

const TaskPriorityCard = ({ stats }) => {
  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="bg-danger/5 border border-danger/10 p-4 rounded-2xl">
        <span className="text-[10px] font-montserrat font-bold text-danger uppercase tracking-wider block mb-1">High Priority</span>
        <div className="flex items-end justify-between">
          <span className="text-2xl font-cinzel font-bold text-danger leading-none">{stats.high}</span>
          <div className="h-1.5 w-12 bg-danger/20 rounded-full overflow-hidden">
            <div className="h-full bg-danger w-3/4" />
          </div>
        </div>
      </div>
      <div className="bg-warning/5 border border-warning/10 p-4 rounded-2xl">
        <span className="text-[10px] font-montserrat font-bold text-warning uppercase tracking-wider block mb-1">Due Today</span>
        <div className="flex items-end justify-between">
          <span className="text-2xl font-cinzel font-bold text-warning leading-none">{stats.dueToday}</span>
          <div className="h-1.5 w-12 bg-warning/20 rounded-full overflow-hidden">
            <div className="h-full bg-warning w-1/2" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskPriorityCard;
