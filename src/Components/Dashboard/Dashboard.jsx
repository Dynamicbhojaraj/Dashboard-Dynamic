// src/components/Dashboard/Dashboard.jsx
import React from 'react';
import Header from '../Header/Header';
import LeftPanel from '../LeftPanel/LeftPanel';
import RightPanel from '../RightPanel/RightPanel';
import './Dashboard.css';

function Dashboard() {
  return (
    <div className="dashboard-container">
      <Header />
      <div className="dashboard-content">
        <LeftPanel />
        <RightPanel />
      </div>
    </div>
  );
}

export default Dashboard;