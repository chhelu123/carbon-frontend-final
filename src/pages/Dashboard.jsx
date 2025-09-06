import React from 'react';

function Dashboard() {
  return (
    <div className="page">
      <h2>Blue Carbon MRV Dashboard</h2>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Restorations</h3>
          <p className="stat-number">156</p>
        </div>
        
        <div className="stat-card">
          <h3>Verified Projects</h3>
          <p className="stat-number">89</p>
        </div>
        
        <div className="stat-card">
          <h3>Carbon Credits Issued</h3>
          <p className="stat-number">12,450 BCC</p>
        </div>
        
        <div className="stat-card">
          <h3>Active Participants</h3>
          <p className="stat-number">45</p>
        </div>
      </div>
      
      <div className="recent-activity">
        <h3>Recent Activity</h3>
        <div className="activity-list">
          <div className="activity-item">
            <span>New restoration submitted - Sundarbans</span>
            <span className="timestamp">2 hours ago</span>
          </div>
          <div className="activity-item">
            <span>Credits issued - 250 BCC</span>
            <span className="timestamp">5 hours ago</span>
          </div>
          <div className="activity-item">
            <span>Data verified - Project #123</span>
            <span className="timestamp">1 day ago</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;