// Dashboard.js (Main Dashboard Component)
import React, { useState } from 'react';
import EnergyMonitoring from './EnergyMonitoring';
import WasteManagement from './WasteManagement';
import GreenSkills from './GreenSkills';
import './Dashboard.css';

const Dashboard = ({ energyData, wasteData, trainingData }) => {
  const [activeTab, setActiveTab] = useState('energy');

  const renderTabContent = () => {
    switch(activeTab) {
      case 'energy':
        return <EnergyMonitoring data={energyData} />;
      case 'waste':
        return <WasteManagement data={wasteData} />;
      case 'training':
        return <GreenSkills data={trainingData} />;
      default:
        return <EnergyMonitoring data={energyData} />;
    }
  };

  return (
    <div className="dashboard-page">
      <div className="container">
        <div className="section-title">
          <h2>Real-Time Monitoring Dashboard</h2>
          <p>Track and manage your energy consumption, waste production, and access green training resources</p>
        </div>
        
        <div className="dashboard-tabs">
          <button 
            className={`tab-button ${activeTab === 'energy' ? 'active' : ''}`}
            onClick={() => setActiveTab('energy')}
          >
            Energy Monitoring
          </button>
          <button 
            className={`tab-button ${activeTab === 'waste' ? 'active' : ''}`}
            onClick={() => setActiveTab('waste')}
          >
            Waste Management
          </button>
          <button 
            className={`tab-button ${activeTab === 'training' ? 'active' : ''}`}
            onClick={() => setActiveTab('training')}
          >
            Green Skills Training
          </button>
        </div>
        
        <div className="dashboard-content">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;