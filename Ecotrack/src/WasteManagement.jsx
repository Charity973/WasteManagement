// src/components/dashboard/WasteManagement.jsx
import React from 'react';

const WasteManagement = ({ data }) => {
  const metrics = [
    { title: 'Weekly Waste', value: '12 kg', icon: 'fas fa-trash' },
    { title: 'Recycling Rate', value: '65%', icon: 'fas fa-recycle' },
    { title: 'Until Next Pickup', value: '2 days', icon: 'fas fa-calendar' },
    { title: 'Recycling Earnings', value: 'Ksh 1,200', icon: 'fas fa-coins' }
  ];

  const recyclingData = [
    { material: 'Plastic', quantity: '3.5 kg', date: 'August 15, 2025', status: 'Scheduled' },
    { material: 'Paper', quantity: '2.1 kg', date: 'August 15, 2025', status: 'Scheduled' },
    { material: 'Glass', quantity: '1.8 kg', date: 'August 22, 2025', status: 'Pending' },
    { material: 'Metal', quantity: '0.9 kg', date: 'August 22, 2025', status: 'Pending' }
  ];

  return (
    <div className="tab-content active">
      <h3>Waste Management Tracking</h3>
      <p>Monitor your waste production, recycling efforts, and schedule pickups.</p>
      
      <div className="metrics-grid">
        {metrics.map((metric, index) => (
          <div key={index} className="metric-card">
            <i className={metric.icon}></i>
            <div className="metric-value">{metric.value}</div>
            <div className="metric-title">{metric.title}</div>
          </div>
        ))}
      </div>
      
      <div className="chart-container">
        <div className="chart-placeholder">
          <p>Waste Composition Chart Would Appear Here</p>
        </div>
      </div>
      
      <h4>Recycling Schedule</h4>
      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>Material</th>
              <th>Quantity</th>
              <th>Collection Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {recyclingData.map((item, index) => (
              <tr key={index}>
                <td>{item.material}</td>
                <td>{item.quantity}</td>
                <td>{item.date}</td>
                <td>{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{marginTop: '40px'}}>
        <h4>Waste Reduction Tips</h4>
        <div className="content-grid" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))'}}>
          <div className="content-card">
            <h5>Compost Organic Waste</h5>
            <p>Turn food scraps into nutrient-rich compost for your garden.</p>
          </div>
          <div className="content-card">
            <h5>Reduce Single-Use Plastics</h5>
            <p>Use reusable bags, bottles, and containers to minimize plastic waste.</p>
          </div>
          <div className="content-card">
            <h5>Proper Sorting</h5>
            <p>Correctly separate recyclables to improve recycling efficiency.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WasteManagement;