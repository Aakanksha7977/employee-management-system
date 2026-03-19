import React, { useState, useEffect } from 'react';
import './App.css';
import api from './api';
import EmployeeList from './components/EmployeeList';
import EmployeeForm from './components/EmployeeForm';
import EmployeeDetail from './components/EmployeeDetail';

function App() {
  const [employees, setEmployees] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadEmployees = async () => {
      try {
        setLoading(true);
        const res = await api.get('/employees');
        setEmployees(res.data);
      } catch (err) {
        console.error('Failed to load employees', err);
        setError('Could not load employees from backend.');
      } finally {
        setLoading(false);
      }
    };

    loadEmployees();
  }, []);

  const handleAddEmployee = () => {
    setEditingEmployee(null);
    setShowForm(true);
    setSelectedEmployee(null);
  };

  const handleEditEmployee = (employee) => {
    setEditingEmployee(employee);
    setShowForm(true);
    setSelectedEmployee(null);
  };

  const handleDeleteEmployee = async (id) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) {
      return;
    }

    try {
      await api.delete(`/employees/${id}`);
      setEmployees((prev) => prev.filter((emp) => emp.id !== id));
      setSelectedEmployee(null);
    } catch (err) {
      console.error('Failed to delete employee', err);
      alert('Unable to delete employee.');
    }
  };

  const handleSaveEmployee = async (employeeData) => {
    try {
      if (editingEmployee) {
        const res = await api.put(`/employees/${editingEmployee.id}`, employeeData);
        setEmployees((prev) =>
          prev.map((emp) => (emp.id === editingEmployee.id ? res.data : emp))
        );
      } else {
        const res = await api.post('/employees', employeeData);
        setEmployees((prev) => [...prev, res.data]);
      }
      setShowForm(false);
      setEditingEmployee(null);
    } catch (err) {
      console.error('Failed to save employee', err);
      alert('Unable to save employee.');
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingEmployee(null);
  };

  const handleSelectEmployee = (employee) => {
    setSelectedEmployee(employee);
    setShowForm(false);
    setEditingEmployee(null);
  };

  const handleCloseDetail = () => {
    setSelectedEmployee(null);
  };

  // Filter employees based on search and department
  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.position.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = !departmentFilter || emp.department === departmentFilter;
    return matchesSearch && matchesDepartment;
  });

  const departments = [...new Set(employees.map((emp) => emp.department))];

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1>Employee Management System</h1>
          <p className="subtitle">Manage your workforce efficiently</p>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          {loading ? (
            <div className="no-results">
              <p>Loading employees...</p>
            </div>
          ) : error ? (
            <div className="no-results">
              <p>{error}</p>
            </div>
          ) : !showForm && !selectedEmployee ? (
            <div className="list-view">
              <div className="controls-section">
                <button className="btn btn-primary btn-add" onClick={handleAddEmployee}>
                  + Add New Employee
                </button>

                <div className="filters">
                  <input
                    type="text"
                    placeholder="Search by name, email, or position..."
                    className="search-input"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />

                  <select
                    className="dept-filter"
                    value={departmentFilter}
                    onChange={(e) => setDepartmentFilter(e.target.value)}
                  >
                    <option value="">All Departments</option>
                    {departments.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>

                  <span className="employee-count">{filteredEmployees.length} employees</span>
                </div>
              </div>

              {filteredEmployees.length > 0 ? (
                <EmployeeList
                  employees={filteredEmployees}
                  onEdit={handleEditEmployee}
                  onDelete={handleDeleteEmployee}
                  onSelect={handleSelectEmployee}
                />
              ) : (
                <div className="no-results">
                  <p>No employees found. Try adjusting your filters.</p>
                </div>
              )}
            </div>
          ) : showForm ? (
            <EmployeeForm
              employee={editingEmployee}
              onSave={handleSaveEmployee}
              onCancel={handleFormClose}
            />
          ) : selectedEmployee ? (
            <EmployeeDetail
              employee={selectedEmployee}
              onEdit={handleEditEmployee}
              onDelete={handleDeleteEmployee}
              onClose={handleCloseDetail}
            />
          ) : null}
        </div>
      </main>

      <footer className="app-footer">
        <p>&copy; 2024 Employee Management System. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
