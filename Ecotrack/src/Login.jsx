// src/pages/Login.jsx
import React, { useState } from 'react';

// Example of connecting React to Django backend
const handleLogin = async (formData) => {
  try {
    const response = await fetch('http://localhost:8000/api/auth/login/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });
    
    if (response.ok) {
      const data = await response.json();
      // Handle successful login
    } else {
      // Handle error
    }
  } catch (error) {
    console.error('Login error:', error);
  }
};

const Login = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simple validation
    if (!isLogin && formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }

    // In a real app, you would send this to your backend
    // For demo purposes, we'll just simulate a successful login
    const userData = {
      id: 1,
      name: isLogin ? 'Demo User' : formData.name,
      email: formData.email
    };

    onLogin(userData);
    alert(isLogin ? 'Login successful!' : 'Registration successful!');
  };

  return (
    <div className="page-content">
      <div className="container">
        <div className="section-title">
          <h2>{isLogin ? 'Login' : 'Create Account'}</h2>
          <p>{isLogin ? 'Access your EcoTrack Africa dashboard' : 'Join our community for sustainable living'}</p>
        </div>

        <div style={{maxWidth: "500px", margin: "0 auto"}}>
          <div className="dashboard-tabs">
            <button 
              className={`tab-button ${isLogin ? 'active' : ''}`}
              onClick={() => setIsLogin(true)}
            >
              Login
            </button>
            <button 
              className={`tab-button ${!isLogin ? 'active' : ''}`}
              onClick={() => setIsLogin(false)}
            >
              Register
            </button>
          </div>

          <div className="dashboard-content">
            <form onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="form-group">
                  <label>Full Name</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required 
                  />
                </div>
              )}
              
              <div className="form-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required 
                />
              </div>
              
              <div className="form-group">
                <label>Password</label>
                <input 
                  type="password" 
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required 
                />
              </div>
              
              {!isLogin && (
                <div className="form-group">
                  <label>Confirm Password</label>
                  <input 
                    type="password" 
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required 
                  />
                </div>
              )}
              
              <button type="submit" className="cta-button" style={{width: "100%"}}>
                {isLogin ? 'Login' : 'Create Account'}
              </button>
            </form>

            <div style={{textAlign: "center", marginTop: "20px"}}>
              <p>
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <button 
                  type="button" 
                  onClick={() => setIsLogin(!isLogin)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--primary-green)",
                    cursor: "pointer",
                    textDecoration: "underline"
                  }}
                >
                  {isLogin ? 'Register here' : 'Login here'}
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;