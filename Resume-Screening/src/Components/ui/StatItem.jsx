import React from 'react';

const StatItem = ({ number, label }) => {
  return (
    <div className="col-6 col-md-3">
      <div className="stat-item">
        <div className="stat-number">{number}</div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  );
};

export default StatItem;
