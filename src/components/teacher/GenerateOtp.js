import React, { useState, useEffect } from 'react';
import axios from 'axios';

const GenerateOtp = () => {
  const [classrooms, setClassrooms] = useState([]);
  const [formData, setFormData] = useState({
    classId: '',
    date: '',
    timeSlot: ''
  });

  const [activeSession, setActiveSession] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:8060/classroom/all')
      .then(res => setClassrooms(res.data));
  }, []);

  const generateOtp = () => {
    axios.post('http://localhost:8060/otp/generate', formData)
      .then(res => setActiveSession(res.data))
      .catch(err => alert("Failed to generate OTP"));
  };

  const closeSession = () => {
    axios.post(`http://localhost:8060/otp/close/${activeSession.id}`)
      .then(() => {
        alert("Session closed and absentees marked.");
        setActiveSession(null);
      })
      .catch(err => alert("Error closing session"));
  };

  return (
    <div className="container mt-4">
      <h3>Generate OTP</h3>
      <select className="form-control my-2" onChange={(e) => setFormData({ ...formData, classId: e.target.value })}>
        <option value="">Select Class</option>
        {classrooms.map(cls => (
          <option key={cls.id} value={cls.id}>{cls.className}</option>
        ))}
      </select>
      <input className="form-control my-2" type="date" onChange={(e) => setFormData({ ...formData, date: e.target.value })} />
      <input className="form-control my-2" placeholder="Time Slot" onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })} />
      <button className="btn btn-success" onClick={generateOtp}>Generate OTP</button>

      {activeSession && (
        <div className="card p-3 mt-3">
          <h5>Active OTP Session</h5>
          <p>OTP: <strong>{activeSession.otp}</strong></p>
          <p>Class: {activeSession.classId}</p>
          <p>Date: {activeSession.date}</p>
          <p>Time Slot: {activeSession.timeSlot}</p>
          <button className="btn btn-danger" onClick={closeSession}>Close Session</button>
        </div>
      )}
    </div>
  );
};

export default GenerateOtp;
