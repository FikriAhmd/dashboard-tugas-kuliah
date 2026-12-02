import React from 'react';

function StatsCard({ title, count, colorClass }) {
  return (
    <div className={`stats-card ${colorClass}`}>
      <h3>{title}</h3>
      <p className="stats-number">{count}</p>
    </div>
  );
}

export default StatsCard;