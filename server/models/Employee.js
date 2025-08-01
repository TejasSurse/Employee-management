const mongoose = require('mongoose');

// define the employee schema 
const employeeSchema = new mongoose.Schema({
    name : {
        type : String,
        required : [true, "Name is Required"],
        trim : true,
        minlenght: [2, 'Name must be at least 2 characters']
    },
    department : {
        type : String,
        required : [true, "Department is Required"],
        enum : ['Engineering', 'HR', 'Finance', 'Marketing'],
        trim : true
    },
    jobTitle : {
        type : String,
        required : [true, "Job Title is Required"],
        trim : true,
    },
    salary : {
        type : Number,
        required : [true, "Salary is Required"],
        min : [0 , "Salary must be a positive number"]
    },
}, 
{
    timestamps : true
});


module.exports = mongoose.model('Employee', employeeSchema);
// This exports the Employee model based on the employeeSchema defined above.