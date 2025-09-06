import React, { useState, useEffect } from 'react';
import { getPendingVerifications, verifyData } from '../services/api';

function Verification() {
  const [pending, setPending] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPendingData();
  }, []);

  const loadPendingData = async () => {
    try {
      const data = await getPendingVerifications();
      setPending(data);
    } catch (error) {
      console.error('Error loading pending data:', error);
    }
    setLoading(false);
  };

  const handleVerify = async (id, credits) => {
    try {
      await verifyData(id, credits);
      loadPendingData();
      alert('Data verified successfully!');
    } catch (error) {
      alert('Error verifying data: ' + error.message);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="page">
      <h2>Pending Verifications</h2>
      
      {pending.length === 0 ? (
        <p>No pending verifications</p>
      ) : (
        <div className="verification-list">
          {pending.map(item => (
            <div key={item.id} className="verification-item">
              <h3>Submission #{item.id}</h3>
              <p><strong>Location:</strong> {item.location}</p>
              <p><strong>Area:</strong> {item.area} hectares</p>
              <p><strong>Species:</strong> {item.species}</p>
              <p><strong>Submitted by:</strong> {item.submittedBy}</p>
              
              <div className="verification-actions">
                <input
                  type="number"
                  placeholder="Carbon credits to award"
                  id={`credits-${item.id}`}
                />
                <button
                  onClick={() => {
                    const credits = document.getElementById(`credits-${item.id}`).value;
                    handleVerify(item.id, credits);
                  }}
                >
                  Verify & Issue Credits
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Verification;