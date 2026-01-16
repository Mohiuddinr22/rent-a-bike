const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
    adminID: {
        type: String,
        required: true
    },
    name: {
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
    }
});

const Admin = mongoose.model('Admin', adminSchema);
module.exports = Admin;