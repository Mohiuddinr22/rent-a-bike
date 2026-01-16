const mongoose = require('mongoose');

const historySchema = mongoose.Schema({
    historyID: {
        type: String,
        required: true
    },
    clientID: {
        type: String,
        required: true
    },
    bikeID: {
        type: String,
        required: true
    },
    startTime: {
        type: String,
        required: true
    },
    endTime: {
        type: String,
        required: true
    },
    duration: {
        type: String,
        required: true
    },
    cost: {
        type: Number,
        required: true
    },
    rating: {
        type: Number,
        required: true
    },
    feedback: {
        type: String
    }
});

const History = mongoose.model('History', historySchema);
module.exports = History;