import { useState, useEffect } from 'react';
import axios from 'axios';

// Component to display and manage employee list
function EmployeeList({ search, department, refreshKey }) {
  // State for employees and editing mode
  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);

  // Fetch employees on mount, search/department change, or refreshKey change
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        // Build query string for search and filter
        const params = new URLSearchParams();
        if (search) params.append('search', search);
        if (department) params.append('department', department);
        // Fetch employees from API
        const response = await axios.get(`http://localhost:5000/api/employees?${params}`);
        setEmployees(response.data);
      } catch (err) {
        console.error('Error fetching employees:', err);
        alert('Failed to fetch employees');
      }
    };
    fetchEmployees();
  }, [search, department, refreshKey]); // Re-fetch when refreshKey changes

  // Handle delete employee
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/employees/${id}`);
      // Update state to remove deleted employee
      setEmployees(employees.filter((emp) => emp._id !== id));
    } catch (err) {
      console.error('Error deleting employee:', err);
      alert('Failed to delete employee');
    }
  };

  // Start editing an employee
  const startEditing = (employee) => {
    setEditingEmployee(employee);
  };

  // Close editing mode
  const closeEditing = () => {
    setEditingEmployee(null);
  };

  return (
    <div className="card shadow-sm animate__animated animate__fadeInUp animate__delay-3s">
      <div className="card-body">
        <h2 className="card-title mb-3">Employees</h2>
        {employees.length === 0 ? (
          <p className="text-muted">No employees found.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Job Title</th>
                  <th>Salary</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((employee) => (
                  <tr
                    key={employee._id}
                    className="animate__animated animate__fadeIn"
                    style={{ animationDuration: '0.5s' }}
                  >
                    <td>{employee.name}</td>
                    <td>{employee.department}</td>
                    <td>{employee.jobTitle}</td>
                    <td>${employee.salary.toFixed(2)}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-primary me-2"
                        onClick={() => startEditing(employee)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(employee._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {/* Render edit form inline */}
        {editingEmployee && (
          <div className="mt-4 animate__animated animate__slideInUp">
            <EmployeeForm
              employee={editingEmployee}
              setEditingEmployee={setEditingEmployee}
              refreshEmployees={refreshEmployees}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default EmployeeList;