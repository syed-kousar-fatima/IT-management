import React from 'react';

const Card = ({ children, className = '', noPadding = false }) => {
  return (
    <div className={`bg-surface rounded-2xl border border-gray-100 shadow-sm overflow-hidden ${!noPadding ? 'p-4' : ''} ${className}`}>
      {children}
    </div>
  );
};

export default Card;
