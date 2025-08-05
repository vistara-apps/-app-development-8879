import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Promotion from './pages/Promotion';
import Insights from './pages/Insights';
import Partnerships from './pages/Partnerships';
import Landing from './pages/Landing';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <Router>
      <div className="min-h-screen">
        <Header isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />
        <Routes>
          <Route path="/" element={
            isAuthenticated ? <Dashboard /> : <Landing setIsAuthenticated={setIsAuthenticated} />
          } />
          <Route path="/promotion" element={<Promotion />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/partnerships" element={<Partnerships />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;