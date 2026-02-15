import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import ReportCrime from './pages/ReportCrime';
import ViewCrimes from './pages/ViewCrimes';
import './App.css';

function App() {

  const [darkMode, setDarkMode] = useState(false);

  return (
    <Router>
      <div className={darkMode ? "app dark" : "app"}>

        <Header toggleTheme={() => setDarkMode(!darkMode)} />

        <div className="page-content">
          <Routes>
            <Route path="/" element={<ReportCrime />} />
            <Route path="/report" element={<ReportCrime />} />
            <Route path="/view" element={<ViewCrimes />} />
          </Routes>
        </div>

        <footer className="footer">
          © 2026 Crime Reporting System 
        </footer>

      </div>
    </Router>
  );
}

export default App;
