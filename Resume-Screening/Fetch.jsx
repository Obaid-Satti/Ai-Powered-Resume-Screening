import React, { useState } from 'react';

const TestNLP = () => {
  const [files, setFiles] = useState([]);
  const [jobDescription, setJobDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles(selectedFiles);
    console.log('Selected files:', selectedFiles.map(f => f.name));
  };

  const testNLPProcessing = async () => {
    if (files.length === 0) {
      console.error('Please upload at least one resume file');
      return;
    }
    
    if (!jobDescription.trim()) {
      console.error('Please enter job description');
      return;
    }

    setIsLoading(true);
    console.log('Starting NLP processing...');

    try {
      const formData = new FormData();
      files.forEach(file => formData.append('resumes', file));
      formData.append('jobDesc', jobDescription);

      const startTime = Date.now();
      const response = await fetch('http://127.0.0.1:5000/match', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'NLP processing failed');
      }

      const resultData = await response.json();
      const processingTime = (Date.now() - startTime) / 1000;
      
      console.log('----- NLP PROCESSING RESULTS -----');
      console.log(`Processed ${files.length} files in ${processingTime.toFixed(2)} seconds`);
      console.log('Job Description:', jobDescription);
      console.log('Results:', resultData);
      
      resultData.forEach(result => {
        console.log(`\nFile: ${result.filename}`);
        
        let scoreValue = result.score;
        if (typeof scoreValue === 'string') {
          scoreValue = parseFloat(scoreValue.replace('%', ''));
        }
        
        const displayScore = typeof scoreValue === 'number' 
          ? `${scoreValue.toFixed(1)}%` 
          : scoreValue;
          
        console.log(`Score: ${displayScore}`);
        console.log(`Category: ${result.category}`);
      });
      
    } catch (err) {
      console.error('NLP PROCESSING ERROR:', err.message);
    } finally {
      setIsLoading(false);
      console.log('----- PROCESSING COMPLETE -----');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h2>NLP Processing Test</h2>
      
      <div style={{ margin: '20px 0' }}>
        <label>
          <strong>Job Description:</strong>
          <textarea
            rows={5}
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Enter job description..."
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </label>
      </div>
      
      <div style={{ margin: '20px 0' }}>
        <input
          type="file"
          accept=".pdf,.docx"
          onChange={handleFileChange}
          multiple
        />
        <p style={{ fontSize: '0.9em', marginTop: '5px' }}>
          Selected files: {files.length} 
          {files.length > 0 && ` (${files.map(f => f.name).join(', ')})`}
        </p>
      </div>
      
      <button 
        onClick={testNLPProcessing}
        disabled={isLoading}
        style={{
          background: '#007bff',
          color: 'white',
          border: 'none',
          padding: '10px 15px',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        {isLoading ? 'Processing...' : 'Test NLP Matching'}
      </button>
      
      {isLoading && (
        <div style={{ marginTop: '15px' }}>
          <p>Processing {files.length} files... Check browser console</p>
        </div>
      )}
    </div>
  );
};

export default TestNLP;