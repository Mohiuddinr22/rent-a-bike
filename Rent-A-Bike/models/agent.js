const mongoose = require('mongoose');
const url = 'mongodb://localhost:27017/rent-a-bike';

mongoose.connect(url)
.then(()=>{
    console.log('Database Connected!');
}).catch(e=>{
    console.log('Error: ' + e);
});

const agentSchema = new mongoose.Schema({
    agentID: {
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
    standCount: {
        type: Number,
        required: true,
        max: 5
    },
    standIds: {
        type: [String],
        required: true
    },
    salary: {
        type: Number
    },
    cps: {
        type: Number
    }
});

const Agent = mongoose.model('Agent', agentSchema);

async function checkID(id, postcode){
    try{
        const filter = { 
            agentID: { $regex: `${id}`, $options: 'i' },
            address: { $regex: `${postcode}`, $options: 'i' }
        };
        const exists = await Agent.findOne(filter);
        return exists ? true : false;
    }catch(e){
        console.log('Error: ' + e);
        return false;
    }
}

function makeID(num, postcode){
    return `AG-${num}-${postcode}-BD24`;
}

async function generateAgentID(postcode){
    try{
        const filter = { address: { $regex: `${postcode}`, $options: 'i' } };
        const projection = { agentID: 1 };

        const data = await Agent.find(filter).select(projection);
        
        let i = 1;
        for (let d of data) {
            const idExists = await checkID(makeID(i, postcode), postcode);
            if (!idExists) {
                return makeID(i, postcode);
            } else {
                i += 1;
            }
        }
    } catch (e) {
        console.log('Error: ' + e);
    }
}

module.exports = {Agent, generateAgentID};

