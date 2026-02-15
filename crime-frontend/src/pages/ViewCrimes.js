import React, { useEffect, useState } from 'react';
import api from '../services/api';
import './ViewCrimes.css';

function ViewCrimes() {
  const [crimes, setCrimes] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.get('')
      .then(res => setCrimes(res.data))
      .catch(err => console.error(err));
  }, []);

  const filteredCrimes = crimes.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  const total = crimes.length;
  const resolved = crimes.filter(c => c.status === 'Resolved').length;
  const pending = total - resolved;

  return (
    <div className="dashboard-container">

      <h2 className="page-title">Crime Dashboard</h2>

      {/* Stats Section */}
      <div className="stats-container">
        <div className="stat-card total">
          <h4>Total Reports</h4>
          <p>{total}</p>
        </div>

        <div className="stat-card pending">
          <h4>Pending</h4>
          <p>{pending}</p>
        </div>

        <div className="stat-card resolved">
          <h4>Resolved</h4>
          <p>{resolved}</p>
        </div>
      </div>

      {/* Search */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Crime List */}
      {filteredCrimes.length === 0 && (
        <p className="no-data">No crimes found.</p>
      )}

      {filteredCrimes.map(c => (
        <div className="crime-card" key={c.id}>
          <h5>{c.title}</h5>
          <p>{c.description}</p>

          <span className={`status ${c.status === 'Resolved' ? 'resolved' : 'pending'}`}>
            {c.status || 'Pending'}
          </span>
        </div>
      ))}

    </div>
  );
}

export default ViewCrimes;
