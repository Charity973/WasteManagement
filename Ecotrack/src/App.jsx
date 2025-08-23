// App.js (Main React Component)
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Home from './Home';
import Dashboard from './Dashboard';
import About from './About';
import Solution from './Solution';
import GetInvolved from './GetInvolved';
import Blog from './Blog';
import Contact from './Contact';
import Login from './Login';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [energyData, setEnergyData] = useState([]);
  const [wasteData, setWasteData] = useState([]);
  const [trainingData, setTrainingData] = useState([]);

  // Simulate fetching data from backend
  useEffect(() => {
    // Mock energy data
    const mockEnergyData = [
      { month: 'Jan', consumption: 320, cost: 8500 },
      { month: 'Feb', consumption: 302, cost: 8000 },
      { month: 'Mar', consumption: 291, cost: 7700 },
      { month: 'Apr', consumption: 245, cost: 6500 },
      { month: 'May', consumption: 220, cost: 5800 },
      { month: 'Jun', consumption: 210, cost: 5500 },
    ];
    setEnergyData(mockEnergyData);

    // Mock waste data
    const mockWasteData = [
      { material: 'Plastic', quantity: 3.5, value: 450 },
      { material: 'Paper', quantity: 2.1, value: 210 },
      { material: 'Glass', quantity: 1.8, value: 180 },
      { material: 'Metal', quantity: 0.9, value: 360 },
      { material: 'Organic', quantity: 3.7, value: 0 },
    ];
    setWasteData(mockWasteData);

    // Mock training data
    const mockTrainingData = [
      { course: 'Solar Installation', progress: 65, participants: 120 },
      { course: 'Waste Management', progress: 80, participants: 95 },
      { course: 'Energy Auditing', progress: 45, participants: 75 },
      { course: 'Green Entrepreneurship', progress: 90, participants: 110 },
    ];
    setTrainingData(mockTrainingData);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <Router>
      <div className="App">
        <Header user={user} onLogout={handleLogout} />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route 
              path="/dashboard" 
              element={
                <Dashboard 
                  energyData={energyData}
                  wasteData={wasteData}
                  trainingData={trainingData}
                />
              } 
            />
            <Route path="/about" element={<About />} />
            <Route path="/solution" element={<Solution />} />
            <Route path="/get-involved" element={<GetInvolved />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route 
              path="/login" 
              element={<Login onLogin={handleLogin} />} 
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;