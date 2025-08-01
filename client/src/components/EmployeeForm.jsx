import { useState, useEffect } from 'react';
import axios from 'axios';

// Component to add or edit an employee
function EmployeeForm({ employee, setEditingEmployee, refreshEmployees }) {
  // State for form fields
  const [formData, setFormData] = useState({
    name: '',
    department: '',
    jobTitle: '',
    salary: ''
  });

  // Populate form with employee data if editing
  useEffect(() => {
    if (employee) {
      setFormData({
        name: employee.name,
        department: employee.department,
        jobTitle: employee.jobTitle,
        salary: employee.salary
      });
    }
  }, [employee]);

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (employee) {
        // Update existing employee
        await axios.put(`http://localhost:5000/api/employees/${employee._id}`, formData);
        setEditingEmployee(null); // Exit editing mode
      } else {
        // Add new employee
        await axios.post('http://localhost:5000/api/employees', formData);
      }
      // Reset form
      setFormData({ name: '', department: '', jobTitle: '', salary: '' });
      // Trigger employee list refresh
      refreshEmployees();
    } catch (err) {
      console.error('Error saving employee:', err);
      alert('Failed to save employee');
    }
  };

  // Handle cancel button for editing
  const handleCancel = () => {
    setEditingEmployee(null);
    setFormData({ name: '', department: '', jobTitle: '', salary: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="animate__animated animate__slideInUp">
      <h3 className="mb-3">{employee ? 'Edit Employee' : 'Add Employee'}</h3>
      <div className="mb-3">
        <label htmlFor="name" className="form-label">Name</label>
        <input
          type="text"
          name="name"
          id="name"
          className="form-control"
          placeholder="Enter name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>
      <div className="mb-3">
        <label htmlFor="department" className="form-label">Department</label>
        <select
          name="department"
          id="department"
          className="form-select"
          value={formData.department}
          onChange={handleChange}
          required
        >
          <option value="">Select Department</option>
          <option value="Engineering">Engineering</option>
          <option value="HR">HR</option>
          <option value="Marketing">Marketing</option>
          <option value="Finance">Finance</option>
        </select>
      </div>
      <div className="mb-3">
        <label htmlFor="jobTitle" className="form-label">Job Title</label>
        <input
          type="text"
          name="jobTitle"
          id="jobTitle"
          className="form-control"
          placeholder="Enter job title"
          value={formData.jobTitle}
          onChange={handleChange}
          required
        />
      </div>
      <div className="mb-3">
        <label htmlFor="salary" className="form-label">Salary</label>
        <input
          type="number"
          name="salary"
          id="salary"
          className="form-control"
          placeholder="Enter salary"
          value={formData.salary}
          onChange={handleChange}
          required
          min="0"
        />
      </div>
      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary">
          {employee ? 'Update' : 'Add'}
        </button>
        {employee && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default EmployeeForm;