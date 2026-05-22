import React from 'react';

const STATUS_MAP = {
  AVAILABLE:  { label: 'Available',  cls: 'badge' },
  ACCEPTED:   { label: 'Accepted',   cls: 'badge badge-accepted' },
  ASSIGNED:   { label: 'Assigned',   cls: 'badge badge-assigned' },
  PICKED_UP:  { label: 'Picked Up',  cls: 'badge badge-picked_up' },
  DELIVERED:  { label: 'Delivered',  cls: 'badge badge-delivered' },
};

export default function StatusBadge({ status }) {
  const { label, cls } = STATUS_MAP[status] || { label: status, cls: 'badge' };
  return <span className={cls}>{label}</span>;
}
