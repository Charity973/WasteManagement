// EnergyMonitoring.js (Dashboard Component)
import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const EnergyMonitoring = ({ data }) => {
  const chartData = {
    labels: data.map(item => item.month),
    datasets: [
      {
        label: 'Energy Consumption (kWh)',
        data: data.map(item => item.consumption),
        borderColor: '#FF8C00',
        backgroundColor: 'rgba(255, 140, 0, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: 'Monthly Energy Consumption Trend'
      }
    }
  };

  const metrics = [
    { title: 'Current Usage', value: '4.2 kW', icon: 'fas fa-bolt' },
    { title: 'Monthly Cost', value: 'Ksh 8,450', icon: 'fas fa-money-bill-wave' },
    { title: 'CO₂ Saved', value: '42 kg', icon: 'fas fa-tree' },
    { title: 'Goal Achievement', value: '78%', icon: 'fas fa-trophy' }
  ];

  const applianceData = [
    { appliance: 'Refrigerator', consumption: '150W', usage: '24 hrs', cost: 'Ksh 2,400' },
    { appliance: 'Air Conditioner', consumption: '1000W', usage: '8 hrs', cost: 'Ksh 3,200' },
    { appliance: 'Lighting', consumption: '60W', usage: '10 hrs', cost: 'KSh 720' },
    { appliance: 'TV & Electronics', consumption: '120W', usage: '6 hrs', cost: 'Ksh 432' }
  ];

  return (
    <div className="tab-content active">
      <h3>Real-Time Energy Consumption</h3>
      <p>Monitor your electricity usage, set conservation goals, and track your savings.</p>
      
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
        <Line data={chartData} options={options} />
      </div>
      
      <h4>Appliance Breakdown</h4>
      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>Appliance</th>
              <th>Power Consumption</th>
              <th>Daily Usage</th>
              <th>Cost</th>
            </tr>
          </thead>
          <tbody>
            {applianceData.map((item, index) => (
              <tr key={index}>
                <td>{item.appliance}</td>
                <td>{item.consumption}</td>
                <td>{item.usage}</td>
                <td>{item.cost}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EnergyMonitoring;