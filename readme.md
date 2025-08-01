Project Overview
Features:

Create Employee: Add an employee with details (name, department, job title, salary).
Read Employees: Display a list of employees with search by name and filter by department.
Update Employee: Edit employee details.
Delete Employee: Remove an employee.
Bulk Salary Increment: Increment all employees’ salaries by a specified percentage via an API route.
Search and Filter: Search employees by name and filter by department.

Tech Stack:

MongoDB: NoSQL database for storing employee data.
Express.js: Backend API for CRUD operations and salary increment.
React (Vite): Frontend for user interface, using Vite for faster development and builds.
Node.js: Backend runtime.
Bootstrap 5 (CDN): For responsive styling, included via CDN in the React app.

Best Practices:

Modular code structure (separate models, routes, components).
Environment variables for sensitive data (MongoDB URI).
Error handling in backend (try-catch) and frontend (user feedback).
RESTful API design.
React hooks (useState, useEffect) for state management.
Input validation and Bootstrap for a polished UI.

Prerequisites

Tools: Node.js (v16+), MongoDB Atlas (free tier), VS Code.
Setup Time: ~5 minutes (assumes Node.js and npm are installed).
Dependencies: Backend: express, mongoose, cors, dotenv. Frontend: axios (Vite includes React by default).
MongoDB Atlas: Sign up at MongoDB Atlas, create a free cluster, and get the connection string.