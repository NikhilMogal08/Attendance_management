// src/components/common/Login.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';


function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:8060/users/login', formData);

      const { role, id } = res.data;

      // Redirect based on role
      if (role === 'ADMIN') {
        navigate(`/admin/dashboard`);
       }
       else if (role === 'TEACHER') {
        navigate(`/teacher/dashboard/${id}`);
      } else if (role === 'STUDENT') {
        navigate(`/student/dashboard/${id}`);
      } 
      
      else {
        setError('Invalid role');
      }
    } catch (err) {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="container mt-5">
      <h2>Login</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Email:</label>
          <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label>Password:</label>
          <input type="password" name="password" className="form-control" value={formData.password} onChange={handleChange} required />
        </div>
        <button className="btn btn-primary">Login</button>
      </form>
      <strong>Don't have an account? <Link to="/" className="text-info fw-bold">Register here</Link></strong>
    </div>
  );
}

export default Login;
