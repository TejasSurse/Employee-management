import { useState } from 'react';
import EmployeeList from './components/EmployeeList';
import EmployeeForm from './components/EmployeeForm';
import SalaryIncrement from './components/SalaryIncrement';
import './App.css';

// Main App component
function App() {
  // State for search, filter, and refresh trigger
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [refreshKey, setRefreshKey] = useState(0); // Trigger for refreshing employee list

  // Function to trigger employee list refresh
  const refreshEmployees = () => {
    setRefreshKey((prev) => prev + 1); // Increment to force re-fetch
  };

  return (
    <div className="container mt-5">
      {/* Header with modern styling */}
      <h1 className="text-center mb-4 animate__animated animate__fadeIn">
        Employee Management System
      </h1>
      {/* Card for form */}
      <div className="card shadow-sm mb-4 animate__animated animate__fadeInUp">
        <div className="card-body">
          <EmployeeForm refreshEmployees={refreshEmployees} />
        </div>
      </div>
      {/* Card for search and filter controls */}
      <div className="card shadow-sm mb-4 animate__animated animate__fadeInUp animate__delay-1s">
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-6">
              <input
                type="text"
                className="form-control"
                placeholder="Search by name"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="col-md-6">
              <select
                className="form-select"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              >
                <option value="">All Departments</option>
                <option value="Engineering">Engineering</option>
                <option value="HR">HR</option>
                <option value="Marketing">Marketing</option>
                <option value="Finance">Finance</option>
              </select>
            </div>
          </div>
        </div>
      </div>
      {/* Card for salary increment */}
      <div className="card shadow-sm mb-4 animate__animated animate__fadeInUp animate__delay-2s">
        <div className="card-body">
          <SalaryIncrement refreshEmployees={refreshEmployees} />
        </div>
      </div>
      {/* Employee list */}
      <EmployeeList
        search={search}
        department={department}
        refreshKey={refreshKey}
      />
    </div>
  );
}

export default App;