import React from 'react';
import Button from '../components/ui/Button';
import { useNavigate } from 'react-router-dom';

const Result = () => {
  const navigate = useNavigate();

  return (
    <div className="container mt-5 text-center">
      <h2>Results Page</h2>
      <p>This is a placeholder for the results page.</p>
      <Button variant="primary" onClick={() => navigate('/dashboard')}>
        Back to Dashboard
      </Button>
    </div>
  );
};

export default Result;
