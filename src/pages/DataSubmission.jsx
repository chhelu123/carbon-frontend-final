import React, { useState } from 'react';
import { submitRestorationData } from '../services/api';

function DataSubmission() {
  const [formData, setFormData] = useState({
    location: '',
    area: '',
    species: '',
    walletAddress: ''
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await submitRestorationData(formData);
      setResult(response);
    } catch (error) {
      setResult({ error: error.message });
    }
    
    setLoading(false);
  };

  return (
    <div className="page">
      <h2>Submit Restoration Data</h2>
      
      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label>Location (GPS Coordinates)</label>
          <input
            type="text"
            value={formData.location}
            onChange={(e) => setFormData({...formData, location: e.target.value})}
            placeholder="22.2587° N, 88.3639° E"
            required
          />
        </div>
        
        <div className="form-group">
          <label>Area (hectares)</label>
          <input
            type="number"
            value={formData.area}
            onChange={(e) => setFormData({...formData, area: e.target.value})}
            required
          />
        </div>
        
        <div className="form-group">
          <label>Species</label>
          <input
            type="text"
            value={formData.species}
            onChange={(e) => setFormData({...formData, species: e.target.value})}
            placeholder="Rhizophora mucronata"
            required
          />
        </div>
        
        <div className="form-group">
          <label>Wallet Address</label>
          <input
            type="text"
            value={formData.walletAddress}
            onChange={(e) => setFormData({...formData, walletAddress: e.target.value})}
            placeholder="0x..."
            required
          />
        </div>
        
        <button type="submit" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Data'}
        </button>
      </form>
      
      {result && (
        <div className={`result ${result.error ? 'error' : 'success'}`}>
          {result.error ? result.error : `Success! Transaction ID: ${result.transactionId}`}
        </div>
      )}
    </div>
  );
}

export default DataSubmission;