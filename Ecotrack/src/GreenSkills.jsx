// src/components/dashboard/GreenSkills.jsx
import React from 'react';

const GreenSkills = ({ data }) => {
  const metrics = [
    { title: 'Courses Available', value: '12', icon: 'fas fa-book' },
    { title: 'Trained Ambassadors', value: '350+', icon: 'fas fa-users' },
    { title: 'Completion Rate', value: '85%', icon: 'fas fa-certificate' },
    { title: 'Job Placements', value: '120+', icon: 'fas fa-briefcase' }
  ];

  const courses = [
    { name: 'Solar Installation Basics', duration: '4 weeks', level: 'Beginner' },
    { name: 'Waste Management Techniques', duration: '6 weeks', level: 'Intermediate' },
    { name: 'Energy Auditing', duration: '8 weeks', level: 'Advanced' },
    { name: 'Green Entrepreneurship', duration: '10 weeks', level: 'Intermediate' }
  ];

  return (
    <div className="tab-content active">
      <h3>Green Skills Training Programs</h3>
      <p>Access courses and resources to build sustainable skills and become a Green Ambassador.</p>
      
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
          <p>Training Progress Chart Would Appear Here</p>
        </div>
      </div>
      
      <h4>Available Courses</h4>
      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>Course Name</th>
              <th>Duration</th>
              <th>Level</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course, index) => (
              <tr key={index}>
                <td>{course.name}</td>
                <td>{course.duration}</td>
                <td>{course.level}</td>
                <td>
                  <button className="cta-button" style={{padding: "5px 10px", fontSize: "0.8rem"}}>
                    Enroll Now
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{marginTop: '40px'}}>
        <h4>Become a Green Ambassador</h4>
        <div className="content-grid" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))'}}>
          <div className="content-card">
            <h5>Training Program</h5>
            <p>Complete our comprehensive training to become a certified Green Ambassador.</p>
            <button className="cta-button" style={{marginTop: '15px'}}>Learn More</button>
          </div>
          <div className="content-card">
            <h5>Community Projects</h5>
            <p>Lead sustainability initiatives in your community with our support.</p>
            <button className="cta-button" style={{marginTop: '15px'}}>View Projects</button>
          </div>
          <div className="content-card">
            <h5>Career Opportunities</h5>
            <p>Access job placements in the growing green economy sector.</p>
            <button className="cta-button" style={{marginTop: '15px'}}>Explore Jobs</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GreenSkills;