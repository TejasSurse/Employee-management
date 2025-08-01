import { useState } from 'react';
import axios from 'axios';

// Component to handle bulk salary increment
function SalaryIncrement({ refreshEmployees }) {
  const [percentage, setPercentage] = useState('');

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Send increment request to API
      await axios.post('http://localhost:5000/api/employees/increment-salary', { percentage });
      alert(`Salaries incremented by ${percentage}%`);
      setPercentage(''); // Reset form
      // Trigger employee list refresh
      refreshEmployees();
    } catch (err) {
      console.error('Error incrementing salaries:', err);
      alert('Failed to increment salaries');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="animate__animated animate__slideInUp">
      <h3 className="mb-3">Bulk Salary Increment</h3>
      <div className="input-group mb-3">
        <input
          type="number"
          className="form-control"
          placeholder="Percentage (e.g., 10)"
          value={percentage}
          onChange={(e) => setPercentage(e.target.value)}
          required
          min="0"
        />
        <button className="btn btn-primary" type="submit">
          Apply Increment
        </button>
      </div>
    </form>
  );
}

export default SalaryIncrement;