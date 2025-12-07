import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';

const StudentDashboard = () => {
  const { studentUserId } = useParams(); 
  const [otpCode, setOtpCode] = useState('');
  const [attendanceRecords, setAttendanceRecords] = useState([]);

  const handleOtpSubmit = async () => {
    try {
      const response = await axios.post(`http://localhost:8060/student/submit-otp/${studentUserId}`, { otpCode }, {
        headers: { 'Content-Type': 'application/json' }
      });
      toast.success(response.data);
      fetchAttendanceRecords();
    } catch (error) {
  const errorMessage = error?.response?.data || 'Invalid or wrong otp';
  toast.error('Failed to mark attendance: ' + errorMessage);
}

  };

  const fetchAttendanceRecords = async () => {
    try {
      const response = await axios.get(`http://localhost:8060/student/attendance/${studentUserId}`);
      setAttendanceRecords(response.data);
    } catch (error) {
      toast.error('Failed to fetch attendance');
    }
  };

  useEffect(() => {
    fetchAttendanceRecords();
  }, []);

  return (
    <div className="container mt-4">
      <ToastContainer />
            <nav className="navbar navbar-light bg-light px-3">
  <span className="navbar-brand">Student Dashboard</span>
  <div className="ms-auto">
    <Link to="/login" className="btn btn-danger">Logout</Link>
  </div>
</nav>
      {/* <h3>Student Dashboard</h3> */}

      {/* OTP Submit Section */}
      <div className="card p-3 mb-4">
        <h5>Submit OTP to Mark Attendance</h5>
        <input
          type="text"
          className="form-control my-2"
          placeholder="Enter OTP"
          value={otpCode}
          onChange={(e) => setOtpCode(e.target.value)}
        />
        <button className="btn btn-success" onClick={handleOtpSubmit}>Submit OTP</button>
      </div>

      {/* Attendance Records */}
      <div className="card p-3">
        <h5>Your Attendance Records</h5>
        <table className="table table-striped mt-3">
          <thead>
            <tr>
              <th>ID</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {attendanceRecords.map((record) => (
              <tr key={record.id}>
                <td>{record.id}</td>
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

export default StudentDashboard;
