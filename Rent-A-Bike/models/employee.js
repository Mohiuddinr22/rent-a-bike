const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
    employeeID: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true,
        minLength: 5,
        maxLength: 50
    },
    email: {
        type: String,
        required: true,
        minLength: 5,
        maxLength: 50
    },
    password: {
        type: String,
        required: true,
        minLength: 8,
        maxLength: 50
    },
    NID: {
        type: String,
        required: true,
        minLength: 11,
        maxLength: 11
    },
    contact: {
        type: String,
        required: true,
        minLength: 11,
        maxLength: 11
    },
    address: {
        type: String,
        required: true,
        minLength: 10,
        maxLength: 200
    },
    salary: {
        type: Number
    },
    standID: {
        type: String
    }
});

const Employee = mongoose.model('Employee', employeeSchema);

module.exports = Employee;