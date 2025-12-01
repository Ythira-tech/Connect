import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home/Home';
import Login from './pages/Auth/Login';
import Signup from './pages/Auth/Signup';
import Dashboard from './pages/Dashboard/Dashboard'; // Add this import
import Marketplace from './pages/Marketplace/Marketplace';
import AICoach from './pages/AICoach/AICoach';
import Community from './pages/Community/Community';
import Weather from './pages/Weather/Weather';
import Learning from './pages/Learning/Learning';
import Grants from './pages/Grants/Grants';
import Profile from './pages/Profile/Profile';

function App() {
  return (
    <div className="App">
      {/* Global Styles */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Inter', sans-serif;
          background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
          overflow-x: hidden;
        }
        
        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        
        ::-webkit-scrollbar-thumb {
          background: #22c55e;
          border-radius: 10px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: #16a34a;
        }
      `}</style>

      {/* Main App Content with Router */}
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/ai-coach" element={<AICoach />} />
          <Route path="/community" element={<Community />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/learning" element={<Learning />} />
          <Route path="/grants" element={<Grants />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;