import React from 'react';

const Button = ({ children, type = 'button', variant = 'primary', className = '', onClick, ...props }) => {
  return (
    <button 
      type={type} 
      className={`btn btn-${variant} ${className}`} 
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
