import React from 'react';

const STATUS_STYLES = {
  Pending: 'badge-pending',
  Approved: 'badge-approved',
  Ongoing: 'badge-ongoing',
  Completed: 'badge-completed',
  Cancelled: 'badge-cancelled',
};

export function StatusBadge({ status }) {
  return <span className={STATUS_STYLES[status] || 'badge bg-dark-700 text-dark-300'}>{status}</span>;
}

export function TypeBadge({ type }) {
  return (
    <span className={`badge ${type === 'Car' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'bg-orange-500/20 text-orange-400 border border-orange-500/30'}`}>
      {type}
    </span>
  );
}
