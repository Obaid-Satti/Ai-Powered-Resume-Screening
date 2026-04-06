import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './RankedCandidate.css';
import Button from '../components/ui/Button';
import Cookies from 'js-cookie';

const RankedCandidates = () => {
  const [candidates, setCandidates] = useState([]);
  const [categories, setCategories] = useState([]);
  const [role, setRole] = useState('');
  const [loading, setLoading] = useState(true);
  const [topPerformer, setTopPerformer] = useState(null);
  const navigate = useNavigate();

  const fetchCandidates = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/candidate/all', {
        headers: { Authorization: `Bearer ${Cookies.get("token")}` }
      });
      const candidatesArray = res.data.candidates || [];

      let filtered = role
        ? candidatesArray.filter((c) => c.category === role)
        : candidatesArray;

      filtered = filtered.sort((a, b) => b.score - a.score);

      setCandidates(filtered);

      if (filtered.length > 0) {
        setTopPerformer(filtered[0]);
      } else {
        setTopPerformer(null);
      }
    } catch (err) {
      console.error('Failed to fetch candidates:', err);
      setCandidates([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/candidate/all', {
        headers: { Authorization: `Bearer ${Cookies.get("token")}` }
      });
      const candidatesArray = res.data.candidates || [];
      const uniqueCategories = [...new Set(candidatesArray.map((c) => c.category))];
      setCategories(uniqueCategories);
    } catch (err) {
      console.error('Failed to fetch categories:', err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchCandidates();
  }, [role]);

  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };

  return (
    <div className="bg-light min-vh-100" style={{ minWidth: "100vw" ,    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
 }}>

      <div className="container-fluid px-3 px-sm-4 px-lg-5 py-4">
        <div className="row">
          <div className="col-12">
            <div className="text-center mb-5">
<div className="hero-section bg-white text-dark rounded-4 p-4 p-md-5 mb-4 position-relative overflow-hidden">
      <div className="hero-bg-pattern"></div>
                <div className="position-relative z-2">
                  <Button
                    variant=""
                    className="btn-lg mb-4 border-2 fw-semibold text-white"
                    style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}
                    onClick={handleBackToDashboard}
                  >
                    <i className="bi bi-arrow-left me-2"></i>
                    Back to Dashboard
                  </Button>
                  <h1 className="display-4 fw-bold mb-3">
                    <i className="bi bi-trophy-fill text-warning me-3"></i>
                    Ranked Candidates
                  </h1>
                  <p className="lead mb-0 opacity-90">
                    Discover and evaluate top talent for your organization
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row justify-content-center mb-4">
          <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-4">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <div className="d-flex align-items-center mb-3">
                  <div className="bg-primary bg-gradient rounded-circle p-2 me-3">
                    <i className="bi bi-funnel-fill text-white"></i>
                  </div>
                  <h5 className="card-title mb-0 fw-semibold">Filter by Role</h5>
                </div>
                <select
                  id="roleSelect"
                  className="form-select form-select-lg border-2"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="">🌟 All Categories</option>
                  {categories.map((cat, idx) => (
                    <option key={idx} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {topPerformer && (
          <div className="row justify-content-center mb-4">
            <div className="col-12 col-lg-10">
              <div className="card border-0 shadow-lg bg-gradient position-relative overflow-hidden" 
                   style={{background: 'linear-gradient(135deg, #fff3cd 0%, #ffeaa7 100%)'}}>
                <div className="card-body p-4 p-md-5">
                  <div className="position-absolute top-0 end-0 opacity-10">
                    <i className="bi bi-trophy-fill" style={{fontSize: '8rem'}}></i>
                  </div>
                  
                  <div className="position-relative z-2">
                    <div className="d-flex align-items-center mb-4">
                      <div className="bg-warning bg-gradient rounded-circle p-3 me-3 shadow">
                        <i className="bi bi-trophy-fill text-white fs-2"></i>
                      </div>
                      <div>
                        <h3 className="fw-bold text-warning-emphasis mb-1">🏆 Top Performer</h3>
                        <p className="text-muted mb-0">Outstanding candidate profile</p>
                      </div>
                    </div>

                    <div className="row g-3">
                      <div className="col-lg-3 col-md-6">
                        <div className="card bg-white bg-opacity-75 border-0 h-100">
                          <div className="card-body text-center">
                            <i className="bi bi-person-circle text-primary fs-4 mb-2"></i>
                            <h6 className="card-subtitle text-muted mb-1">Name</h6>
                            <p className="card-text fw-semibold">{topPerformer.name || "Unknown"}</p>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-3 col-md-6">
                        <div className="card bg-white bg-opacity-75 border-0 h-100">
                          <div className="card-body text-center">
                            <i className="bi bi-briefcase-fill text-info fs-4 mb-2"></i>
                            <h6 className="card-subtitle text-muted mb-1">Category</h6>
                            <span className="badge bg-primary rounded-pill px-3 py-2">
                              {topPerformer.category}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-3 col-md-6">
                        <div className="card bg-white bg-opacity-75 border-0 h-100">
                          <div className="card-body text-center">
                            <i className="bi bi-star-fill text-warning fs-4 mb-2"></i>
                            <h6 className="card-subtitle text-muted mb-1">Score</h6>
                            <span className="badge bg-success bg-gradient rounded-pill fs-6 px-3 py-2">
                              {topPerformer.score}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-3 col-md-6">
                        <div className="card bg-white bg-opacity-75 border-0 h-100">
                          <div className="card-body text-center">
                            <i className="bi bi-gear-fill text-secondary fs-4 mb-2"></i>
                            <h6 className="card-subtitle text-muted mb-1">Top Skills</h6>
                            <p className="card-text fw-semibold small">
                              {topPerformer.top_skills?.slice(0, 3).join(", ") || "N/A"}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="row justify-content-center">
          <div className="col-12">
            <div className="card border-0 shadow-sm">
              {loading ? (
                <div className="card-body text-center py-5">
                  <div className="spinner-border text-primary mb-3" style={{width: '3rem', height: '3rem'}} role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <h4 className="fw-semibold text-muted">Loading candidates...</h4>
                  <p className="text-muted mb-0">Please wait while we fetch the data</p>
                </div>
              ) : candidates.length === 0 ? (
                <div className="card-body text-center py-5">
                  <div className="mb-4">
                    <i className="bi bi-inbox text-muted" style={{fontSize: '4rem'}}></i>
                  </div>
                  <h4 className="fw-semibold text-muted mb-3">No candidates found</h4>
                  <p className="text-muted mb-4">
                    {role
                      ? `No candidates found for "${role}" role.`
                      : 'No candidates available at the moment.'}
                  </p>
                  {role && (
                    <Button
                      variant="outline-primary"
                      className="btn-lg"
                      onClick={() => setRole('')}
                    >
                      <i className="bi bi-arrow-clockwise me-2"></i>
                      Show All Roles
                    </Button>
                  )}
                </div>
              ) : (
                <>
                  <div className="card-header bg-light border-bottom-2">
                    <div className="row align-items-center">
                      <div className="col-12 col-md-6">
                        <div className="d-flex align-items-center">
                          <div className="bg-primary bg-gradient rounded-circle p-2 me-3">
                            <i className="bi bi-people-fill text-white"></i>
                          </div>
                          <div>
                            <h6 className="mb-0 fw-semibold">
                              <span className="text-primary">{candidates.length}</span> candidate
                              {candidates.length !== 1 ? 's' : ''} found
                            </h6>
                          </div>
                        </div>
                      </div>
                      <div className="col-12 col-md-6 text-md-end mt-2 mt-md-0">
                        {role && (
                          <div className="d-flex align-items-center justify-content-md-end">
                            <i className="bi bi-filter-circle-fill text-info me-2"></i>
                            <span className="text-muted">
                              Filtered by: <span className="fw-semibold text-dark">{role}</span>
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="d-none d-lg-block">
                    <div className="table-responsive">
                      <table className="table table-hover table-striped align-middle mb-0">
                        <thead className="table-dark">
                          <tr>
                            <th className="text-center fw-semibold">
                              <i className="bi bi-hash me-1"></i>Rank
                            </th>
                            <th className="fw-semibold">
                              <i className="bi bi-person me-1"></i>Name
                            </th>
                            <th className="fw-semibold">
                              <i className="bi bi-tools me-1"></i>Top Skills
                            </th>
                            <th className="fw-semibold">
                              <i className="bi bi-briefcase me-1"></i>Category
                            </th>
                            <th className="text-center fw-semibold">
                              <i className="bi bi-star me-1"></i>Score
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {candidates.map((candidate, idx) => (
                            <tr
                              key={candidate._id || idx}
                              className={idx === 0 ? "table-warning border-start border-warning border-4" : ""}
                            >
                              <td className="text-center">
                                {idx === 0 ? (
                                  <span className="badge bg-warning text-dark rounded-circle p-2 fw-bold">
                                    <i className="bi bi-trophy-fill"></i>
                                  </span>
                                ) : idx === 1 ? (
                                  <span className="badge bg-secondary rounded-circle p-2 fw-bold">
                                    {idx + 1}
                                  </span>
                                ) : idx === 2 ? (
                                  <span className="badge bg-warning bg-opacity-75 text-dark rounded-circle p-2 fw-bold">
                                    {idx + 1}
                                  </span>
                                ) : (
                                  <span className="badge bg-light text-dark rounded-circle p-2 fw-bold">
                                    {idx + 1}
                                  </span>
                                )}
                              </td>
                              <td>
                                <div className="d-flex align-items-center">
                                  <div className="bg-primary bg-gradient rounded-circle me-2 d-flex align-items-center justify-content-center" 
                                       style={{width: '32px', height: '32px'}}>
                                    <i className="bi bi-person-fill text-white"></i>
                                  </div>
                                  <span className="fw-semibold">{candidate.name || "Unknown"}</span>
                                </div>
                              </td>
                              <td>
                                <div className="d-flex flex-wrap gap-1">
                                  {candidate.top_skills?.slice(0, 3).map((skill, skillIdx) => (
                                    <span key={skillIdx} className="badge bg-light text-dark border">
                                      {skill}
                                    </span>
                                  )) || <span className="text-muted fst-italic">N/A</span>}
                                </div>
                              </td>
                              <td>
                                <span className="badge bg-primary bg-gradient rounded-pill px-3 py-2">
                                  {candidate.category}
                                </span>
                              </td>
                              <td className="text-center">
                                <span className="badge bg-success bg-gradient rounded-pill fs-6 px-3 py-2 fw-bold">
                                  {candidate.score}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="d-block d-lg-none p-3">
                    <div className="row g-3">
                      {candidates.map((candidate, idx) => (
                        <div key={candidate._id || idx} className="col-12">
                          <div className={`card border-0 shadow-sm ${idx === 0 ? "border-start border-warning border-4" : ""}`}>
                            {idx === 0 && (
                              <div className="card-header bg-warning bg-opacity-25 border-0">
                                <div className="d-flex align-items-center">
                                  <i className="bi bi-trophy-fill text-warning me-2"></i>
                                  <span className="fw-bold text-warning-emphasis">Top Performer</span>
                                </div>
                              </div>
                            )}
                            <div className="card-body">
                              <div className="d-flex justify-content-between align-items-start mb-3">
                                <div className="d-flex align-items-center">
                                  {idx === 0 ? (
                                    <span className="badge bg-warning text-dark rounded-circle me-2 p-2">
                                      <i className="bi bi-trophy-fill"></i>
                                    </span>
                                  ) : (
                                    <span className="badge bg-primary rounded-circle me-2 p-2 fw-bold">
                                      {idx + 1}
                                    </span>
                                  )}
                                  <div>
                                    <h6 className="card-title mb-0 fw-semibold">{candidate.name || "Unknown"}</h6>
                                  </div>
                                </div>
                                <span className="badge bg-success bg-gradient rounded-pill fs-6 px-3 py-2 fw-bold">
                                  {candidate.score}
                                </span>
                              </div>
                              
                              <div className="row g-2">
                                <div className="col-12">
                                  <div className="d-flex align-items-center mb-2">
                                    <i className="bi bi-briefcase-fill text-info me-2"></i>
                                    <strong className="me-2">Category:</strong>
                                    <span className="badge bg-primary bg-gradient rounded-pill">
                                      {candidate.category}
                                    </span>
                                  </div>
                                </div>
                                <div className="col-12">
                                  <div className="d-flex align-items-start">
                                    <i className="bi bi-tools text-secondary me-2 mt-1"></i>
                                    <div>
                                      <strong className="me-2">Skills:</strong>
                                      <div className="d-flex flex-wrap gap-1 mt-1">
                                        {candidate.top_skills?.slice(0, 3).map((skill, skillIdx) => (
                                          <span key={skillIdx} className="badge bg-light text-dark border">
                                            {skill}
                                          </span>
                                        )) || <span className="text-muted fst-italic">N/A</span>}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RankedCandidates;