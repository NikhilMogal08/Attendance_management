// src/components/admin/AdminDashboard.js
import React from 'react';
import { Link } from 'react-router-dom';
import ManageTeachers from './ManageTeachers';
import AdminAttendanceReport from './AdminAttendanceReport';
const AdminDashboard = () => {
  return (
    <div className="container mt-4">
      <h2>Admin Dashboard</h2>
      <nav className="navbar navbar-light bg-light px-3">
  <span className="navbar-brand">Dashboard</span>
  <div className="ms-auto">
    <button
      className="btn btn-danger"
      onClick={() => {
        localStorage.clear(); // Clear token/session
        window.location.href = '/login'; // Force full reload
      }}
    >
      Logout
    </button>
  </div>
</nav>

      <div className="btn btn-primary list-group mt-4 success">
        <Link to="/admin/students" className=" list-group-item list-group-item-action ">Manage Students</Link>
        <Link to="/admin/teachers" className="list-group-item list-group-item-action">Manage Teachers</Link>
        {/* <Link to="/admin/attendance" className="list-group-item list-group-item-action">View Attendance</Link> */}
        <Link to="/admin/attendance-report" className="list-group-item list-group-item-action">Attendance Report</Link> 
        <Link to="/admin/add-student" className="list-group-item list-group-item-action">Add Student</Link>
      </div>


      
    </div>
  );
};

export default AdminDashboard;
