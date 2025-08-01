const express = require('express');
const router = express.Router();
const Employee = require('../models/Employee');

// GET all employees (supports search and filter)
router.get('/', async (req, res) => {
  try {
    const { search, department } = req.query;
    // Build query object for filtering
    const query = {};
    if (search) query.name = { $regex: search, $options: 'i' }; // Case-insensitive search
    if (department) query.department = department;

    // Fetch employees from MongoDB
    const employees = await Employee.find(query);
    res.json(employees);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// POST a new employee
router.post('/', async (req, res) => {
  try {
    // Create new employee with request body data
    const employee = new Employee(req.body);
    // Save to database
    await employee.save();
    res.status(201).json(employee);
  } catch (err) {
    res.status(400).json({ message: 'Invalid data', error: err.message });
  }
});

// PUT update an employee by ID
router.put('/:id', async (req, res) => {
  try {
    // Find and update employee
    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true } // Return updated document, validate input
    );
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.json(employee);
  } catch (err) {
    res.status(400).json({ message: 'Invalid data', error: err.message });
  }
});

// DELETE an employee by ID
router.delete('/:id', async (req, res) => {
  try {
    // Find and delete employee
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// POST bulk salary increment
router.post('/increment-salary', async (req, res) => {
  try {
    const { percentage } = req.body;
    // Validate percentage
    if (!percentage || percentage < 0) {
      return res.status(400).json({ message: 'Invalid percentage' });
    }
    // Update all employees' salaries
    await Employee.updateMany(
      {},
      { $mul: { salary: 1 + percentage / 100 } } // Multiply salary by (1 + percentage/100)
    );
    res.json({ message: `Salaries incremented by ${percentage}%` });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;