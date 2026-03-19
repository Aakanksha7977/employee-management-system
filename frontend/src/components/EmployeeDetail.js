import React from 'react';
import './EmployeeDetail.css';

function EmployeeDetail({ employee, onEdit, onDelete, onClose }) {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const calculateTenure = (joinDate) => {
    const today = new Date();
    const join = new Date(joinDate);
    let years = today.getFullYear() - join.getFullYear();
    let months = today.getMonth() - join.getMonth();

    if (months < 0) {
      years--;
      months += 12;
    }

    if (years === 0 && months === 0) {
      return 'Recently joined';
    }
    if (years === 0) {
      return `${months} month${months > 1 ? 's' : ''}`;
    }
    return `${years} year${years > 1 ? 's' : ''} ${months} month${months > 1 ? 's' : ''}`;
  };

  return (
    <div className="employee-detail-container">
      <div className="detail-card">
        <button className="btn-close" onClick={onClose}>✕</button>

        <div className="detail-header">
          <div className="avatar">
            {employee.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="header-info">
            <h1>{employee.name}</h1>
            <p className="position">{employee.position}</p>
          </div>
        </div>

        <div className="detail-section">
          <h2>Contact Information</h2>
          <div className="info-grid">
            <div className="info-item">
              <label>Email</label>
              <p>
                <a href={`mailto:${employee.email}`}>{employee.email}</a>
              </p>
            </div>
            <div className="info-item">
              <label>Phone</label>
              <p>
                <a href={`tel:${employee.phone}`}>{employee.phone}</a>
              </p>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h2>Employment Information</h2>
          <div className="info-grid">
            <div className="info-item">
              <label>Department</label>
              <p className="badge-inline">{employee.department}</p>
            </div>
            <div className="info-item">
              <label>Position</label>
              <p>{employee.position}</p>
            </div>
            <div className="info-item">
              <label>Join Date</label>
              <p>{formatDate(employee.joinDate)}</p>
            </div>
            <div className="info-item">
              <label>Tenure</label>
              <p>{calculateTenure(employee.joinDate)}</p>
            </div>
            <div className="info-item">
              <label>Annual Salary</label>
              <p className="salary">{formatCurrency(employee.salary)}</p>
            </div>
            <div className="info-item">
              <label>Monthly Salary</label>
              <p className="salary">{formatCurrency(employee.salary / 12)}</p>
            </div>
          </div>
        </div>

        <div className="detail-actions">
          <button
            className="btn btn-primary"
            onClick={() => onEdit(employee)}
          >
            ✏️ Edit Employee
          </button>
          <button
            className="btn btn-danger"
            onClick={() => onDelete(employee.id)}
          >
            🗑️ Delete Employee
          </button>
          <button
            className="btn btn-secondary"
            onClick={onClose}
          >
            Back to List
          </button>
        </div>
      </div>
    </div>
  );
}

export default EmployeeDetail;
