import React from 'react';

const LoadingSpinner = ({ size = 'medium', color = 'primary' }) => {
  const sizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-6 h-6',
    large: 'w-8 h-8'
  };

  const colorClasses = {
    primary: 'border-purple-600',
    white: 'border-white',
    gray: 'border-gray-400'
  };

  return (
    <div className={`loading-spinner ${sizeClasses[size]}`}>
      <div className={`spinner-ring ${colorClasses[color]}`}></div>
    </div>
  );
};

export default LoadingSpinner;
