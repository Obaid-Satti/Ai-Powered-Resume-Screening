import React from 'react';

const DashboardCard = ({ 
  title, 
  description, 
  features, 
  iconClass, 
  cardClass, 
  iconContainerClass, 
  onClick, 
  actionText 
}) => {
  return (
    <div className={`col-12 col-md-6 col-lg-5`}>
      <div className={`dashboard-card ${cardClass}`} onClick={onClick}>
        <div className="card-icon-container">
          <div className={`card-icon ${iconContainerClass}`}>
            <i className={iconClass}></i>
          </div>
        </div>
        <div className="card-content">
          <h3 className="card-title">{title}</h3>
          <p className="card-description">{description}</p>
          <div className="card-features">
            {features.map((feature, index) => (
              <div key={index} className="feature-item">
                <i className="bi bi-check-circle-fill me-2"></i>
                {feature}
              </div>
            ))}
          </div>
        </div>
        <div className="card-action">
          <span className="action-text">
            {actionText}
            <i className="bi bi-arrow-right ms-2"></i>
          </span>
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
