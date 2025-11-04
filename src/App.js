import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import LoadingBar from './components/LoadingBar';
import Home from './pages/Home';
import Search from './pages/Search';
import Analytics from './pages/Analytics';
import Resume from './pages/Resume';
import Chatbot from './pages/Chatbot';
import Login from './pages/Login';
import Signup from './pages/Signup';
import CollegeScholarships from './pages/CollegeScholarships';
import Quiz from './pages/Quiz';
import OrganizationPortal from './pages/OrganizationPortal';
import Team from './pages/Team';
import ScholarshipMap from './pages/ScholarshipMap';

function App() {
  const [loading, setLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      setIsAuthenticated(true);
    }
  }, []);

  if (!isAuthenticated) {
    return (
      <Router>
        <div className="App">
          {loading && <LoadingBar />}
          <Routes>
            <Route path="/" element={<Login setLoading={setLoading} setIsAuthenticated={setIsAuthenticated} />} />
            <Route path="/signup" element={<Signup setLoading={setLoading} setIsAuthenticated={setIsAuthenticated} />} />
            <Route path="*" element={<Login setLoading={setLoading} setIsAuthenticated={setIsAuthenticated} />} />
          </Routes>
          <Toaster position="top-right" />
        </div>
      </Router>
    );
  }

  return (
    <Router>
      <div className="App">
        {loading && <LoadingBar />}
        <Navbar setIsAuthenticated={setIsAuthenticated} />
        <Routes>
          <Route path="/" element={<Home setLoading={setLoading} />} />
          <Route path="/search" element={<Search setLoading={setLoading} />} />
          <Route path="/analytics" element={<Analytics setLoading={setLoading} />} />
          <Route path="/resume" element={<Resume setLoading={setLoading} />} />
          <Route path="/chatbot" element={<Chatbot setLoading={setLoading} />} />
          <Route path="/colleges" element={<CollegeScholarships setLoading={setLoading} />} />
          <Route path="/quiz" element={<Quiz setLoading={setLoading} />} />
          <Route path="/organization" element={<OrganizationPortal setLoading={setLoading} />} />
          <Route path="/team" element={<Team setLoading={setLoading} />} />
          <Route path="/map" element={<ScholarshipMap setLoading={setLoading} />} />
        </Routes>
        <Toaster position="top-right" />
      </div>
    </Router>
  );
}

export default App;