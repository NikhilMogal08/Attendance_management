// src/components/admin/ManageTeachers.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ManageTeachers = () => {
  const [teachers, setTeachers] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    subject: '',
    user: { id: '', name: '', email: '', password: '', role: 'TEACHER' },
  });

  useEffect(() => {
    fetchTeachers();
  }, []);

  const fetchTeachers = async () => {
    try {
      const response = await axios.get('http://localhost:8060/admin/teachers/all');
      setTeachers(response.data);
    } catch (error) {
      toast.error('Error fetching teachers');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('user.')) {
      setFormData({
        ...formData,
        user: { ...formData.user, [name.split('.')[1]]: value }
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:8060/admin/teachers/${editingId}`, formData);
        toast.success('Teacher updated successfully');
        setEditingId(null);
      } else {
        await axios.post('http://localhost:8060/admin/teachers', formData);
        toast.success('Teacher added successfully');
      }
      setFormData({
        subject: '',
        user: { id: '', name: '', email: '', password: '', role: 'TEACHER' },
      });
      fetchTeachers();
    } catch (error) {
      toast.error('Error saving teacher: ' + (error.response?.data?.message || 'Server error'));
    }
  };

  const deleteTeacher = async (id) => {
    if (window.confirm('Are you sure you want to delete this teacher?')) {
      try {
        await axios.delete(`http://localhost:8060/admin/teachers/${id}`);
        toast.success('Teacher deleted successfully');
        fetchTeachers();
      } catch (error) {
        toast.error('Error deleting teacher');
      }
    }
  };

  const editTeacher = (teacher) => {
    setFormData({
      subject: teacher.subject,
      user: {
        id: teacher.user.id,
        name: teacher.user.name,
        email: teacher.user.email,
        password: teacher.user.password,
        role: 'TEACHER'
      }
    });
    setEditingId(teacher.id);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormData({
      subject: '',
      user: { id: '', name: '', email: '', password: '', role: 'TEACHER' },
    });
  };

  return (
    <div className="container">
      <ToastContainer />
      <h3>{editingId ? 'Edit Teacher' : 'Manage Teachers'}</h3>

      <form onSubmit={handleSubmit} className="mb-4">
        <div className="mb-2">
          <input type="text" name="subject" placeholder="Subject" value={formData.subject} onChange={handleChange} className="form-control" required />
        </div>
        <div className="mb-2">
          <input type="text" name="user.name" placeholder="Teacher Name" value={formData.user.name} onChange={handleChange} className="form-control" required />
        </div>
        <div className="mb-2">
          <input type="email" name="user.email" placeholder="Email ID" value={formData.user.email} onChange={handleChange} className="form-control" required />
        </div>
        <div className="mb-2">
          <input type="password" name="user.password" placeholder="Password" value={formData.user.password} onChange={handleChange} className="form-control" required={!editingId} />
        </div>
        <button type="submit" className="btn btn-success me-2">{editingId ? 'Update' : 'Add'} Teacher</button>
        {editingId && <button type="button" className="btn btn-secondary" onClick={cancelEdit}>Cancel</button>}
      </form>

      <h5>All Teachers</h5>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Subject</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {teachers.map((t) => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.subject}</td>
              <td>{t.user.name}</td>
              <td>{t.user.email}</td>
              <td>
                <button className="btn btn-primary btn-sm me-2" onClick={() => editTeacher(t)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => deleteTeacher(t.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManageTeachers;
