import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ManageStudents = () => {
  const [students, setStudents] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    rollNumber: '',
    className: '',
    user: { name: '', email: '', password: '', role: 'STUDENT' },
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await axios.get('http://localhost:8060/admin/students/all');
      setStudents(response.data);
    } catch (error) {
      toast.error('Error fetching students');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('user.')) {
      setFormData((prev) => ({
        ...prev,
        user: { ...prev.user, [name.split('.')[1]]: value }
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        // Prepare data for update (remove password if empty)
        const updateData = { ...formData };
        if (!formData.user.password) delete updateData.user.password;

        await axios.put(`http://localhost:8060/admin/students/${editingId}`, updateData);
        toast.success('Student updated successfully');
        setEditingId(null);
      } else {
        await axios.post('http://localhost:8060/admin/students', formData);
        toast.success('Student added successfully');
      }

      setFormData({
        rollNumber: '',
        className: '',
        user: { name: '', email: '', password: '', role: 'STUDENT' },
      });

      await fetchStudents();
    } catch (error) {
      toast.error('Error: ' + (error.response?.data?.message || error.message));
    }
  };

  const deleteStudent = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await axios.delete(`http://localhost:8060/admin/students/${id}`);
        toast.success('Student deleted');
        fetchStudents();
      } catch (error) {
        toast.error('Error deleting student: ' + error.response?.data?.message);
      }
    }
  };

  const editStudent = (student) => {
    setFormData({
      rollNumber: student.rollNumber,
      className: student.className,
      user: {
        id: student.user.id,
        name: student.user.name,
        email: student.user.email,
        password: student.user.password, // Let admin re-enter password if needed
        role: 'STUDENT'
      }
    });
    setEditingId(student.id);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormData({
      rollNumber: '',
      className: '',
      user: { name: '', email: '', password: '', role: 'STUDENT' },
    });
  };

  return (
    <div className="container mt-4">
      <ToastContainer />
      <h3 className="mb-3">{editingId ? 'Edit Student' : 'Add Student'}</h3>

      <form onSubmit={handleSubmit} className="mb-4">
        <div className="mb-2">
          <input
            type="text"
            name="rollNumber"
            placeholder="Roll Number"
            value={formData.rollNumber}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        <div className="mb-2">
          <input
            type="text"
            name="className"
            placeholder="Class"
            value={formData.className}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        <div className="mb-2">
          <input
            type="text"
            name="user.name"
            placeholder="Student Name"
            value={formData.user.name}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        <div className="mb-2">
          <input
            type="email"
            name="user.email"
            placeholder="Email ID"
            value={formData.user.email}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        <div className="mb-2">
          <input
            type="password"
            name="user.password"
            placeholder={editingId ? "New Password (Optional)" : "Password"}
            value={formData.user.password}
            onChange={handleChange}
            className="form-control"
            required={!editingId} // required only for new student
          />
        </div>
        <button type="submit" className="btn btn-success">
          {editingId ? 'Update Student' : 'Add Student'}
        </button>
        {editingId && (
          <button type="button" onClick={cancelEdit} className="btn btn-secondary ms-2">
            Cancel
          </button>
        )}
      </form>

      <h5>All Students</h5>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Roll No</th>
            <th>Class</th>
            <th>Name</th>
            <th>Email ID</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.rollNumber}</td>
              <td>{s.className}</td>
              <td>{s.user.name}</td>
              <td>{s.user.email}</td>
              <td>
                <button className="btn btn-warning btn-sm me-2" onClick={() => editStudent(s)}>
                  Edit
                </button>
                <button className="btn btn-danger btn-sm" onClick={() => deleteStudent(s.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {students.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center">No students found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ManageStudents;
