import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Components & Pages Imports
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Signup from './pages/Signup'; 
import Dashboard from './pages/Dashboard';
import Editor from './pages/Editor';
import Templates from './pages/Templates';
import AIToolbox from './pages/AIToolbox';
import Profile from './pages/Profile';
import Certificate from './pages/Certificate';

function App() {
  const [user, setUser] = useState(null);

  // DEBUG CHECK: Console mein check karne ke liye ke variables load ho rahe hain
  useEffect(() => {
    console.log("--- Environment Check ---");
   // App.js mein jahan check ho raha hai:
console.log("Firebase Key:", process.env.REACT_APP_RESUME_FIREBASE_KEY ? "✅ Loaded" : "❌ Missing");
console.log("AI Service:", process.env.REACT_APP_AI_SERVICE_TOKEN ? "✅ Loaded" : "❌ Missing");
    console.log("-------------------------");
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-[#030712] text-slate-200 selection:bg-blue-500/30">
        
        <Navbar user={user} setUser={setUser} />

        <main className="container mx-auto px-4 pt-24 pb-12">
          <Routes>
            {/* Public Routes */}
            <Route 
              path="/" 
              element={!user ? <Login setUser={setUser} /> : <Navigate to="/dashboard" />} 
            />

            <Route 
              path="/signup" 
              element={!user ? <Signup setUser={setUser} /> : <Navigate to="/dashboard" />} 
            />

            {/* Protected Routes */}
            <Route 
              path="/dashboard" 
              element={user ? <Dashboard /> : <Navigate to="/" />} 
            />
            
            <Route 
              path="/editor" 
              element={user ? <Editor /> : <Navigate to="/" />} 
            />
            
            <Route 
              path="/templates" 
              element={user ? <Templates /> : <Navigate to="/" />} 
            />
            
            <Route 
              path="/ai-toolbox" 
              element={user ? <AIToolbox /> : <Navigate to="/" />} 
            />
            
            <Route 
              path="/profile" 
              element={user ? <Profile /> : <Navigate to="/" />} 
            />
            
            <Route 
              path="/certificate" 
              element={user ? <Certificate /> : <Navigate to="/" />} 
            />

            {/* 404 Redirect */}
            <Route path="*" element={<Navigate to={user ? "/dashboard" : "/"} />} />
          </Routes>
        </main>

        {/* Futuristic Background Glows */}
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full"></div>
        </div>
      </div>
    </Router>
  );
}

export default App;