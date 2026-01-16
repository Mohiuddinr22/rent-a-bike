const mongoose = require('mongoose');

const standSchema = mongoose.Schema({
    standID: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    agentID: {
        type: String
    },
    bikeCount: {
        type: Number
    },
    openTime: {
        type: String
    },
    closeTime: {
        type: String
    },
    contact: {
        type: String
    }
});

const Stand = mongoose.model('Stand', standSchema);
module.exports = Stand;