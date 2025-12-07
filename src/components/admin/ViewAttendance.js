// src/components/admin/ViewAttendance.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ViewAttendance = () => {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    try {
      const response = await axios.get('http://localhost:8060/admin/attendance');
      setRecords(response.data);
    } catch (error) {
      console.error('Error fetching attendance records', error);
    }
  };

  return (
    <div className="container">
      <h3>Attendance Records</h3>
      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>ID</th>
            <th>Student</th>
            <th>Teacher</th>
            <th>Subject</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <tr key={record.id}>
              <td>{record.id}</td>
              <td>{record.student?.user?.name || 'N/A'}</td>
              <td>{record.teacher?.user?.name || 'N/A'}</td>
              <td>{record.teacher?.subject || 'N/A'}</td>
              <td>{record.status}</td>
              <td>{new Date(record.date).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ViewAttendance;
