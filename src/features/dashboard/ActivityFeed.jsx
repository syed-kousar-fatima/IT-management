import React from 'react';

const ActivityFeed = ({ activities }) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <h3 className="font-cinzel font-bold text-gray-900">Recent Activities</h3>
        <button className="text-xs font-montserrat font-bold text-primary">View All</button>
      </div>
      
      <div className="space-y-4">
        {activities.map((activity, idx) => (
          <div key={idx} className="flex gap-4">
            <div className={`mt-1 p-2 rounded-lg bg-surface border border-gray-100 text-primary shadow-sm`}>
              {activity.icon}
            </div>
            <div className="flex-1 border-b border-gray-50 pb-4">
              <p className="font-poppins text-sm text-gray-900 leading-snug">
                <span className="font-bold">{activity.user}</span> {activity.action}{' '}
                <span className="text-primary font-medium">{activity.target}</span>
              </p>
              <span className="text-[10px] font-poppins text-gray-400 mt-1 block">
                {activity.time}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityFeed;
