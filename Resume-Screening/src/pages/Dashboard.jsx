import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';
import Cookies from 'js-cookie';
import DashboardCard from '../components/ui/DashboardCard';
import StatItem from '../components/ui/StatItem';
const Dashboard = () => {
  const userId = Cookies.get('userId');
console.log("Current User ID:", userId);

  const navigate = useNavigate();

  const handleResumeUpload = () => {
    navigate('/upload');
  };

  const handleRankedCandidates = () => {
    navigate('/rankedcandidate');
  };

  return (
    <div className="dashboard-container">
      <link 
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" 
        rel="stylesheet"
      />

      <div className="container-fluid px-4 py-5">
        <div className="row mb-5">
          <div className="col-12 text-center">
            <div className="dashboard-header">
              <h1 className="dashboard-title">
                <i className="bi bi-speedometer2 me-3"></i>
                HR Dashboard
              </h1>
              <p className="dashboard-subtitle">
                Manage your recruitment process efficiently
              </p>
            </div>
          </div>
        </div>

        <div className="row justify-content-center g-4">
          <DashboardCard 
            title="Resume Upload"
            description="Upload and analyze resumes with AI-powered screening. Match candidates to job requirements instantly."
            features={["AI-powered analysis", "Instant scoring", "Multiple formats"]}
            iconClass="bi bi-cloud-upload-fill"
            cardClass="resume-card"
            iconContainerClass="resume-icon"
            onClick={handleResumeUpload}
            actionText="Start Screening"
          />

          <DashboardCard 
            title="Ranked Candidates"
            description="View and manage your candidate database. Filter by role and see detailed rankings."
            features={["Smart rankings", "Role filtering", "Contact details"]}
            iconClass="bi bi-trophy-fill"
            cardClass="candidates-card"
            iconContainerClass="candidates-icon"
            onClick={handleRankedCandidates}
            actionText="View Candidates"
          />
        </div>

        <div className="row mt-5">
          <div className="col-12">
            <div className="stats-container">
              <div className="row text-center">
                <StatItem number="1,234" label="Total Resumes" />
                <StatItem number="200" label="Active Candidates" />
                <StatItem number="50" label="Positions Filled" />
                <StatItem number="92%" label="Success Rate" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;