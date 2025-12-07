// src/components/teacher/TeacherDashboard.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useParams } from 'react-router-dom'; 
import { Link } from 'react-router-dom';
// Pass teacherUserId as a prop or fetch from session/local storage
const TeacherDashboard = () => {
  const { teacherUserId } = useParams();  
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [attendanceRecords, setAttendanceRecords] = useState([]);

  const generateOtp = async () => {
    try {
      const response = await axios.post(`http://localhost:8060/teacher/generate-otp/${teacherUserId}`);
      setGeneratedOtp(response.data);
      toast.success(`OTP generated: ${response.data}`);
    } catch (error) {
      toast.error('Error generating OTP!');
    }
  };

const fetchAttendanceRecords = async () => {
  try {
    const response = await axios.get(`http://localhost:8060/teacher/attendance/${teacherUserId}`);
    setAttendanceRecords(response.data);
  } catch (error) {
    toast.error('Error fetching attendance!');
  }
};


useEffect(() => {
  if (teacherUserId) {
    fetchAttendanceRecords();
  }
}, [teacherUserId]);


  return (
    <div className="container mt-4">
      <ToastContainer />
      <h3>Teacher Dashboard</h3>
      <nav className="navbar navbar-strong bg-light px-3">
  <span className="navbar-brand">Dashboard</span>
  <div className="ms-auto">
    <Link to="/login" className="btn btn-danger">Logout</Link>
  </div>
</nav>
      {/* OTP Section */}
      <div className="card p-3 mb-4">
        <h5>Generate OTP</h5>
        <button className="btn btn-primary" onClick={generateOtp}>Generate OTP</button>
        {generatedOtp && (
          <div className="mt-3 alert alert-success">
            Generated OTP: <strong>{generatedOtp}</strong>
          </div>
        )}
      </div>

      {/* Attendance Section */}
      <div className="card p-3">
        <h5>Student Attendance Records</h5>
        <table className="table table-bordered mt-3">
          <thead>
            <tr>
              <th>Attendance ID</th>
              <th>Student Name</th>
              <th>Student Email</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {attendanceRecords.map((record) => (
              <tr key={record.id}>
                <td>{record.id}</td>
                <td>{record.student?.user?.name}</td>
                <td>{record.student?.user?.email}</td>
                <td>{record.date}</td>
                <td>{record.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeacherDashboard;
