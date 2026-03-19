import React from 'react';
import './EmployeeList.css';

function EmployeeList({ employees, onEdit, onDelete, onSelect }) {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="employee-list">
      <div className="table-responsive">
        <table className="employees-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Position</th>
              <th>Department</th>
              <th>Salary</th>
              <th>Join Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id} className="employee-row">
                <td className="employee-name">
                  <button
                    className="name-link"
                    onClick={() => onSelect(employee)}
                  >
                    {employee.name}
                  </button>
                </td>
                <td className="employee-email">{employee.email}</td>
                <td className="employee-position">{employee.position}</td>
                <td>
                  <span className="badge">{employee.department}</span>
                </td>
                <td className="employee-salary">
                  {formatCurrency(employee.salary)}
                </td>
                <td className="employee-date">
                  {formatDate(employee.joinDate)}
                </td>
                <td className="actions">
                  <button
                    className="btn btn-sm btn-edit"
                    onClick={() => onEdit(employee)}
                    title="Edit employee"
                  >
                    ✏️ Edit
                  </button>
                  <button
                    className="btn btn-sm btn-delete"
                    onClick={() => onDelete(employee.id)}
                    title="Delete employee"
                  >
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default EmployeeList;
