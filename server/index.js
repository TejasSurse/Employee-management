const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const employeeRoutes = require('./routes/employees.js');

// Load environment variables from .env file
dotenv.config();

// initialize express app
const app = express();

// middleware to parse json request 
app.use(express.json());
// enable cors for frontend communication
app.use(cors());

// connect to mongodb 
mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("Connected to MongoDB"))
.catch((err)=> console.log("Error ", err));

// mount employee routes at /api/employees

app.use("/api/employees", employeeRoutes);

// define port from .env or default to 5000
const PORT = process.env.PORT || 5000;

// start listening server 

app.listen(PORT, ()=>{
    console.log("Server is listening at port ", PORT);
})