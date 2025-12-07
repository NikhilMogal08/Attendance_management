// src/components/Register.js
import React, { useState } from 'react';
import axios from 'axios';
import { Link} from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'STUDENT'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:8060/users/register', formData);
      alert('Registered successfully!');
    } catch (err) {
      alert(err.response?.data || 'Registration failed');
    }
  };

  return (
    <div className="container mt-5 col-md-6">
      <h2 className="mb-4">Register</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group mb-3">
          <label>Name</label>
          <input name="name" type="text" className="form-control" value={formData.name} onChange={handleChange} required />
        </div>
        <div className="form-group mb-3">
          <label>Email</label>
          <input name="email" type="email" className="form-control" value={formData.email} onChange={handleChange} required />
        </div>
        <div className="form-group mb-3">
          <label>Password</label>
          <input name="password" type="password" className="form-control" value={formData.password} onChange={handleChange} required />
        </div>
        <div className="form-group mb-3">
          <label>Role</label>
          <select name="role" className="form-control" value={formData.role} onChange={handleChange}>
            <option value="ADMIN">Admin</option>
            <option value="TEACHER">Teacher</option>
            <option value="STUDENT">Student</option>
          </select>
        </div>
        <button className="btn btn-primary" type="submit">Register</button>
      </form>
      <strong>Already registered? <Link to="/login" className="text-info fw-bold">Login here</Link></strong>
    </div>
  );
};

export default Register;
