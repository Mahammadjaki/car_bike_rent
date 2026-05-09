import React from 'react';

export default function Spinner({ size = 'md', className = '' }) {
  const sizes = { sm: 'w-5 h-5', md: 'w-8 h-8', lg: 'w-12 h-12' };
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className={`${sizes[size]} border-2 border-dark-700 border-t-primary-500 rounded-full animate-spin`} />
    </div>
  );
}

export function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-950">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-dark-700 border-t-primary-500 rounded-full animate-spin mx-auto" />
        <p className="text-dark-400 mt-4 text-sm animate-pulse">Loading...</p>
      </div>
    </div>
  );
}
