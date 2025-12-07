// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Login from './components/Login';
import Register from './components/Register';
import AdminDashboard from './components/admin/AdminDashboard';
import ManageStudents from './components/admin/ManageStudents';
import ManageTeachers from './components/admin/ManageTeachers';
import ViewAttendance from './components/admin/ViewAttendance';
import { ToastContainer } from 'react-bootstrap';
import TeacherDashboard from './components/teacher/TeacherDashboard';
import StudentDashboard from './components/student/StudentDashboard';
import AdminAttendanceReport from './components/admin/AdminAttendanceReport';
import AddStudent from './components/admin/AddStudent';
import GenerateOtp from './components/teacher/GenerateOtp';

function App() {
  return (
    <Router>
      <div>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/students" element={<ManageStudents />} />
        <Route path="/admin/teachers" element={<ManageTeachers />} />
        <Route path="/admin/attendance" element={<ViewAttendance />} />
        <Route path="/admin/add-student" element={<AddStudent />} />
        
        <Route path="/admin/attendance-report" element={<AdminAttendanceReport />} />
        <Route path="/teacher/dashboard/:teacherUserId" element={<TeacherDashboard />} />
        <Route path="/teacher/generate-otp" element={<GenerateOtp />} />
        
        <Route path="/student/dashboard/:studentUserId" element={<StudentDashboard />} />
        {/* You can add more routes as needed */}
      </Routes>
      <ToastContainer />
      </div>
    </Router>
  );
}

export default App;
