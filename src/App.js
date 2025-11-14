import React from 'react';
import Home from './pages/Home/Home';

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

      {/* Main App Content */}
      <Home />
    </div>
  );
}

export default App;