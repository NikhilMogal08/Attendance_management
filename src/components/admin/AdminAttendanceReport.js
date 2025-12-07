import React, { useState } from 'react';
import axios from 'axios';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import autoTable from 'jspdf-autotable';

const AdminAttendanceReport = () => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [records, setRecords] = useState([]);

  const fetchReport = async () => {
    if (!startDate || !endDate) {
      alert("Please select both start and end dates");
      return;
    }
    try {
      const res = await axios.get('http://localhost:8060/admin/attendance-report', {
        params: { startDate, endDate }
      });
      setRecords(res.data);
    } catch (err) {
      alert("Failed to fetch attendance report");
    }
  };

  // CSV Export helper
  const exportToCSV = () => {
    if (records.length === 0) {
      alert('No records to export');
      return;
    }
    const headers = ['Attendance ID', 'Student ID', 'Student Name','Class', 'Date', 'Status'];
    const rows = records.map(r => [
      r.id,
      r.student.id,
      r.student.user.name,
      r.student.className,
      r.date,
      r.status,
    ]);

    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += headers.join(",") + "\r\n";

    rows.forEach(row => {
      csvContent += row.join(",") + "\r\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `attendance_report_${startDate}_to_${endDate}.csv`);
    document.body.appendChild(link); // Required for Firefox
    link.click();
    document.body.removeChild(link);
  };

  // PDF Export helper
  const exportToPDF = () => {
    if (records.length === 0) {
      alert('No records to export');
      return;
    }
    const doc = new jsPDF();

    doc.text(`Attendance Report: ${startDate} to ${endDate}`, 14, 20);

    const tableColumn = ['Attendance ID', 'Student ID', 'Student Name', 'Class', 'Date', 'Status'];
    const tableRows = [];

    records.forEach(record => {
      const recordData = [
        record.id,
        record.student.id,
        record.student.user.name,
        record.student.className,
        record.date,
        record.status,
      ];
      tableRows.push(recordData);
    });

  autoTable(doc, {
  head: [['Attendance ID', 'Student ID', 'Student Name', 'Class', 'Date', 'Status']],
  body: tableRows,
});

    doc.save(`attendance_report_${startDate}_to_${endDate}.pdf`);
  };

  return (
    <div className="container mt-4">
      <h3>Attendance Report</h3>
      <div className="mb-3">
        <label>Start Date:</label>
        <input
          type="date"
          className="form-control"
          value={startDate}
          onChange={e => setStartDate(e.target.value)}
        />
      </div>
      <div className="mb-3">
        <label>End Date:</label>
        <input
          type="date"
          className="form-control"
          value={endDate}
          onChange={e => setEndDate(e.target.value)}
        />
      </div>
      <button className="btn btn-primary mb-3 me-2" onClick={fetchReport}>Get Report</button>
      <button className="btn btn-success mb-3 me-2" onClick={exportToCSV}>Export CSV</button>
      <button className="btn btn-danger mb-3" onClick={exportToPDF}>Export PDF</button>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Attendance ID</th>
            <th>Student ID</th>
            <th>Student Name</th>
            <th>Class</th>
            {/* <th>Section</th> */}
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {records.length === 0 ? (
            <tr><td colSpan="4" className="text-center">No records found</td></tr>
          ) : (
            records.map(record => (
              <tr key={record.id}>
                <td>{record.id}</td>
                <td>{record.student.id}</td>
                <td>{record.student.user.name}</td>
                <td>{record.student.className}</td>
                {/* <td>{record.student.sect}</td> */}
                <td>{record.date}</td>
                <td>{record.status}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AdminAttendanceReport;
