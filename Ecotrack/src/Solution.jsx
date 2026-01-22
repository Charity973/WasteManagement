// src/pages/Solution.jsx
import React from 'react';

const Solution = () => {
  const solutions = [
    {
      title: "Digital Platform",
      icon: "fas fa-laptop-code",
      description: "Our web and mobile platform provides real-time monitoring of energy consumption and waste management with intuitive dashboards.",
      features: ["Real-time data visualization", "Mobile accessibility", "Custom alerts", "Historical data analysis"]
    },
    {
      title: "Green Technology",
      icon: "fas fa-leaf",
      description: "We promote renewable energy adoption, waste reduction, and recycling initiatives through technology-enabled solutions.",
      features: ["Energy efficiency tools", "Waste tracking", "Recycling guides", "Carbon footprint calculator"]
    },
    {
      title: "Community Training",
      icon: "fas fa-users",
      description: "We empower local communities with green skills training and create opportunities for youth, women, and persons with disabilities.",
      features: ["Green ambassador program", "Vocational training", "Job placement", "Entrepreneurship support"]
    }
  ];

  return (
    <div className="page-content">
      <div className="container">
        <div className="section-title">
          <h2>Our Solution</h2>
          <p>How EcoTrack Africa addresses sustainability challenges through technology and community engagement</p>
        </div>

        <div className="content-grid">
          {solutions.map((solution, index) => (
            <div key={index} className="content-card">
              <div className="feature-icon">
                <i className={solution.icon}></i>
              </div>
              <h3>{solution.title}</h3>
              <p>{solution.description}</p>
              <ul>
                {solution.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="section-title" style={{marginTop: "60px"}}>
          <h2>Impact Measurement</h2>
          <p>Tracking our progress toward sustainable development goals</p>
        </div>

        <div className="metrics-grid">
          <div className="metric-card">
            <i className="fas fa-bolt"></i>
            <div className="metric-value">25%</div>
            <div className="metric-title">Average Energy Reduction</div>
          </div>
          <div className="metric-card">
            <i className="fas fa-recycle"></i>
            <div className="metric-value">40%</div>
            <div className="metric-title">Increase in Recycling</div>
          </div>
          <div className="metric-card">
            <i className="fas fa-user-graduate"></i>
            <div className="metric-value">50+</div>
            <div className="metric-title">Green Ambassadors Trained</div>
          </div>
          <div className="metric-card">
            <i className="fas fa-hand-holding-usd"></i>
            <div className="metric-value">Ksh 250 000</div>
            <div className="metric-title">Saved in Energy Costs</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Solution;