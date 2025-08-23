// src/pages/GetInvolved.jsx
import React, { useState } from 'react';

const GetInvolved = () => {
  const [activeForm, setActiveForm] = useState('individual');

  const involvementOptions = [
    {
      title: "For Individuals",
      id: "individual",
      description: "Join our community as a Green Ambassador or participate in our training programs",
      actions: [
        "Sign up for energy monitoring",
        "Join waste management initiative",
        "Enroll in green skills training",
        "Become a Green Ambassador"
      ]
    },
    {
      title: "For Businesses",
      id: "business",
      description: "Partner with us to implement sustainable practices in your organization",
      actions: [
        "Corporate sustainability program",
        "Sponsor community initiatives",
        "Adopt our monitoring platform",
        "Employee volunteering"
      ]
    },
    {
      title: "For Organizations",
      id: "organization",
      description: "Collaborate with us to expand our impact across communities",
      actions: [
        "NGO partnerships",
        "Government initiatives",
        "Research collaborations",
        "Funding opportunities"
      ]
    }
  ];

  return (
    <div className="page-content">
      <div className="container">
        <div className="section-title">
          <h2>Get Involved</h2>
          <p>Join us in creating sustainable communities across Africa</p>
        </div>

        <div className="dashboard-tabs">
          {involvementOptions.map(option => (
            <button 
              key={option.id}
              className={`tab-button ${activeForm === option.id ? 'active' : ''}`}
              onClick={() => setActiveForm(option.id)}
            >
              {option.title}
            </button>
          ))}
        </div>

        <div className="dashboard-content">
          {involvementOptions.map(option => (
            <div key={option.id} className={`tab-content ${activeForm === option.id ? 'active' : ''}`}>
              <h3>{option.title}</h3>
              <p>{option.description}</p>
              
              <div className="content-grid" style={{marginTop: "30px"}}>
                {option.actions.map((action, index) => (
                  <div key={index} className="content-card">
                    <h4>{action}</h4>
                    <button className="cta-button" style={{padding: "10px 20px", marginTop: "15px"}}>
                      Learn More
                    </button>
                  </div>
                ))}
              </div>

              <div style={{marginTop: "40px"}}>
                <h4>Contact Us</h4>
                <p>Ready to get involved? Fill out our interest form and our team will contact you.</p>
                <form style={{maxWidth: "600px", marginTop: "20px"}}>
                  <div className="form-group">
                    <label>Name</label>
                    <input type="text" placeholder="Your full name" />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input type="email" placeholder="Your email address" />
                  </div>
                  <div className="form-group">
                    <label>Interest Area</label>
                    <select>
                      <option>Select your area of interest</option>
                      {option.actions.map((action, index) => (
                        <option key={index}>{action}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Message</label>
                    <textarea placeholder="Tell us about your interest in getting involved"></textarea>
                  </div>
                  <button type="submit" className="cta-button">Submit Interest Form</button>
                </form>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GetInvolved;