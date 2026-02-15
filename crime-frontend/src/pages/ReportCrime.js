import React, { useState } from 'react';
import api from '../services/api';
import './ReportCrime.css';

function ReportCrime() {

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [success, setSuccess] = useState(false);

  const submit = async (e) => {
    e.preventDefault();

    if (!title || !description || !location) {
      alert("Please fill all fields");
      return;
    }

    try {
      await api.post('', {
        title,
        description,
        location
      });

      setSuccess(true);
      setTitle('');
      setDescription('');
      setLocation('');

      setTimeout(() => setSuccess(false), 3000);

    } catch (error) {
      console.error(error);
      alert("Error reporting crime");
    }
  };

  return (
    <div className="report-container">
      <div className="report-card">
        <h2>Report Crime</h2>

        {success && (
          <div className="success-message">
            Crime Reported Successfully ✅
          </div>
        )}

        <form onSubmit={submit}>

          <input
            type="text"
            placeholder="Crime Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            rows="3"
            placeholder="Crime Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option value="">Select Location</option>
            <option>Hyderabad</option>
            <option>Mumbai</option>
            <option>Delhi</option>
            <option>Bangalore</option>
          </select>

          <button type="submit">
            Submit Report
          </button>

        </form>
      </div>
    </div>
  );
}

export default ReportCrime;
