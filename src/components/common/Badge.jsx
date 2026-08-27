import React from 'react';

const Badge = ({ children, variant = 'info', className = '' }) => {
  const variants = {
    success: 'bg-success/10 text-success',
    danger: 'bg-danger/10 text-danger',
    warning: 'bg-warning/10 text-warning',
    info: 'bg-primary/10 text-primary',
    neutral: 'bg-gray-100 text-gray-600'
  };

  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-montserrat font-bold uppercase tracking-wider ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
