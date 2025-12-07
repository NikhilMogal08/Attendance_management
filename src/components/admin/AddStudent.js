import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AddStudent = () => {
const [classrooms, setClassrooms] = useState([]);
const [formData, setFormData] = useState({
name: '',
email: '',
classId: ''
});

useEffect(() => {
axios.get('http://localhost:8060/classroom/all')
.then(res => setClassrooms(res.data))
.catch(err => console.error(err));
}, []);

const handleSubmit = (e) => {
e.preventDefault();
axios.post('http://localhost:8060/admin/student/adding', formData)
.then(() => alert("Student added"))
.catch(err => alert("Error adding student"));
};

return (
<div className="container mt-4">
<h3>Add Student</h3>
<form onSubmit={handleSubmit}>
<input
className="form-control my-2"
placeholder="Name"
value={formData.name}
onChange={(e) => setFormData({ ...formData, name: e.target.value })}
required
/>
<input
className="form-control my-2"
placeholder="Email"
value={formData.email}
onChange={(e) => setFormData({ ...formData, email: e.target.value })}
required
/>
<select
className="form-control my-2"
value={formData.classId}
onChange={(e) => setFormData({ ...formData, classId: e.target.value })}
required
>
<option value="">Select Class & Section</option>
{classrooms.map(cls => (
<option key={cls.id} value={cls.id}>
{cls.className} - {cls.section}
</option>
))}
</select>
<button className="btn btn-primary">Add Student</button>
</form>
</div>
);
};

export default AddStudent;