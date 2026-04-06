import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './ResumeUpload.css';
import Cookies from 'js-cookie';
import Button from '../components/ui/Button';

const ResumeUpload = () => {
  const [files, setFiles] = useState([]);
  const [jobDescription, setJobDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles(selectedFiles);
    setErrors(prev => ({ ...prev, files: '' }));
  };

  const handleBackToDashboard = () => navigate('/dashboard');

  const handleUpload = async () => {
    setErrors({});
    setSuccessMessage('');

    if (files.length === 0) {
      setErrors(prev => ({ ...prev, files: 'Please upload at least one resume' }));
      return;
    }
    if (!jobDescription.trim()) {
      setErrors(prev => ({ ...prev, jobDescription: 'Please enter job description' }));
      return;
    }

    setIsLoading(true);
    try {
      const userId = Cookies.get("userId");

      const countRes = await fetch(`http://localhost:5000/api/candidate/count/${userId}`, {
        headers: { Authorization: `Bearer ${Cookies.get("token")}` }
      });
      const countData = await countRes.json();
      if (countData.resumeCount >= 20) {
        setErrors(prev => ({ ...prev, upload: "You have already uploaded 20 resumes. Upgrade to premium." }));
        setIsLoading(false);
        setTimeout(() => navigate("/plan"), 2000);
        return;
      }

      const matchForm = new FormData();
      files.forEach(file => matchForm.append('resumes', file));
      matchForm.append('jobDesc', jobDescription);

      const matchRes = await fetch('http://127.0.0.1:5001/match', { method: 'POST', body: matchForm });
      const matchData = await matchRes.json();

      if (!Array.isArray(matchData)) throw new Error("Match API did not return an array");

      const storeForm = new FormData();
      storeForm.append("userId", userId);

      matchData.forEach((result, i) => {
        const cleanScore = parseFloat(typeof result.score === 'string' ? result.score.replace('%','') : result.score);
        const skillsStr = Array.isArray(result.top_skills) ? result.top_skills.join(', ') : result.top_skills || "";

        storeForm.append('names', result.name || "Unknown");
        storeForm.append('scores', cleanScore);
        storeForm.append('categories', result.category || "Unknown");
        storeForm.append('top_skills', skillsStr);
        storeForm.append('resumes', files[i]);
      });

      const storeRes = await fetch('http://localhost:5000/api/candidate/store-multiple', { 
        method: 'POST', 
        body: storeForm,
        headers: { Authorization: `Bearer ${Cookies.get("token")}` }
      });
      if (!storeRes.ok) throw new Error("Failed to store candidates");

      await storeRes.json();
      setSuccessMessage(`Successfully processed ${files.length} resume${files.length !== 1 ? 's' : ''}!`);
    } catch (err) {
      setErrors(prev => ({ ...prev, upload: err.message }));
    } finally {
      setIsLoading(false);
    }
  };

  const handleDragOver = e => e.preventDefault();
  const handleDrop = e => {
    e.preventDefault();
    const droppedFiles = Array.from(e.dataTransfer.files);
    const validFiles = droppedFiles.filter(file =>
      file.type === 'application/pdf' ||
      file.type === 'application/msword' ||
      file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    );
    setFiles(validFiles);
    setErrors(prev => ({ ...prev, files: '' }));
  };

  return (
    <div className="resume-wrapper">
      <div className="resume-card">
        <div className="mb-4">
          <Button variant="outline-primary" className="back-button-resume" onClick={handleBackToDashboard}>
            <i className="bi bi-arrow-left me-2"></i>Back to Dashboard
          </Button>
        </div>

        <div className="text-center mb-4">
          <h1 className="resume-title"><i className="bi bi-upload me-2"></i>Resume Upload & Match</h1>
          <p className="resume-subtitle">Upload resumes and find the perfect candidates</p>
        </div>

        {successMessage && (
          <div className="alert alert-success d-flex align-items-center mb-4" role="alert">
            <i className="bi bi-check-circle-fill me-2"></i>{successMessage}
          </div>
        )}

        <div className="mb-4">
          <label htmlFor="jobDescription" className="form-label"><i className="bi bi-briefcase me-2"></i>Job Description</label>
          <textarea
            id="jobDescription"
            className={`form-control ${errors.jobDescription ? 'is-invalid' : ''}`}
            rows={5}
            value={jobDescription}
            onChange={(e) => { setJobDescription(e.target.value); setErrors(prev => ({ ...prev, jobDescription: '' })); }}
            placeholder="Enter detailed job description, requirements, and qualifications..."
          />
          {errors.jobDescription && <div className="invalid-feedback">{errors.jobDescription}</div>}
        </div>

        <div className="mb-4">
          <label className="form-label"><i className="bi bi-file-earmark-text me-2"></i>Resume Files</label>
          <div className={`dropzone ${errors.files ? 'border-danger bg-danger-subtle' : ''}`} onDragOver={handleDragOver} onDrop={handleDrop}>
            <div className="upload-icon"><i className="bi bi-cloud-upload display-1 text-primary"></i></div>
            <p className="text-muted mb-3">Drag & drop resume files here, or click to select</p>
            <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} multiple className="d-none" id="fileInput" />
            <label htmlFor="fileInput" className="btn btn-outline-primary btn-lg" role="button">
              <i className="bi bi-folder2-open me-2"></i>Choose Files
            </label>
            <p className="text-muted small mt-3 mb-0">Accepted formats: PDF, DOCX (Max 10MB per file)</p>
          </div>
          {errors.files && <div className="text-danger small mt-2"><i className="bi bi-exclamation-triangle me-1"></i>{errors.files}</div>}

          {files.length > 0 && (
            <div className="mt-3 p-3 bg-light rounded border-start border-primary border-4">
              <div className="d-flex align-items-center mb-2">
                <i className="bi bi-check-circle-fill text-success me-2"></i>
                <span className="fw-medium">{files.length} file{files.length !== 1 ? 's' : ''} selected</span>
              </div>
              <div className="row g-2">
                {files.map((file, index) => (
                  <div key={index} className="col-12">
                    <div className="d-flex align-items-center small text-muted">
                      <i className="bi bi-file-earmark-pdf me-2 text-danger"></i>
                      <span className="flex-grow-1">{file.name}</span>
                      <span className="badge bg-secondary">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {errors.upload && (
          <div className="alert alert-danger d-flex align-items-center mb-4" role="alert">
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            <div><strong>Upload Error:</strong> {errors.upload}</div>
          </div>
        )}

        <div className="d-grid gap-3">
          <Button variant="primary" className="btn-lg shadow-sm" onClick={handleUpload} disabled={isLoading}>
            {isLoading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                <span>Processing {files.length} files...</span>
              </>
            ) : (
              <>
                <i className="bi bi-upload me-2"></i>Upload & Match Resumes
              </>
            )}
          </Button>

          <Button variant="success" className="btn-lg shadow-sm" onClick={() => navigate('/rankedcandidate')} disabled={isLoading}>
            <i className="bi bi-trophy me-2"></i>View Ranked Candidates
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ResumeUpload;
