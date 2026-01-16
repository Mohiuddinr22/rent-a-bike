const express = require('express');
const app = express();
const mongoose = require('mongoose');
const path = require('path');
const methodOverride = require('method-override');
const morgan = require('morgan');

const url = 'mongodb://localhost:27017/rent-a-bike';

const Agent = require('./models/agent');
const Admin = require('./models/admin');
const Employee = require('./models/employee');
const Client = require('./models/client');
const Bike = require('./models/bike');
const Stand = require('./models/stand');
const History = require('./models/history');

mongoose.connect(url)
.then(()=>{
    console.log('Database Connected!');
}).catch(e=>{
    console.log('Error: ' + e);
});

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, 'styles')));
app.use(express.static(path.join(__dirname, 'models')));
app.use(express.static(path.join(__dirname, 'images')));
app.use(methodOverride('_method'));
app.use(morgan('dev'));

app.get('/', (req, res)=>{
    res.render('home', {page: 'home'});
});

app.get('/test', (req, res)=>{
    res.render('test');
})

app.get('/admins', async (req, res)=>{
    const admins = await Admin.find();
    res.render('admins/admin', {admins, page: 'admin'});
});

app.get('/agents', async (req, res)=>{
    const agents = await Agent.Agent.find();
    res.render('agents/agent', {agents, page: 'agent'});
});

app.get('/employees', async (req, res)=>{
    const employees = await Employee.find();
    res.render('employees/employee', {employees, page: 'employee'});
});

app.get('/clients', async (req, res)=>{
    const clients = await Client.find();
    res.render('clients/client', {clients, page: 'client'});
});

app.get('/bikes', async (req, res)=>{
    const bikes = await Bike.find();
    res.render('bikes/bike', {bikes, page: 'bike'});
});

app.get('/stands', async (req, res)=>{
    const stands = await Stand.find();
    res.render('stands/stand', {stands, page: 'stand'});
});

app.get('/histories', async (req, res)=>{
    const histories = await History.find();
    res.render('histories/history', {histories, page: 'history'});
});

app.get('/admins/newAdmin', (req, res)=>{
    res.render('admins/adminCreate', {page: 'admin'});
});

app.get('/agents/newAgent', (req, res)=>{
    res.render('agents/agentCreate', {page: 'agent'});
});

app.get('/employees/newEmployee', (req, res)=>{
    res.render('employees/employeeCreate', {page: 'employee'});
});

app.get('/clients/newClient', (req, res)=>{
    res.render('clients/clientCreate', {page: 'client'});
});

app.get('/bikes/newBike', (req, res)=>{
    res.render('bikes/bikeCreate', {page: 'bike'});
});

app.get('/stands/newStand', (req, res)=>{
    res.render('stands/standCreate', {page: 'stand'});
});

app.get('/histories/newHistory', (req, res)=>{
    res.render('histories/historyCreate', {page: 'history'});
});

app.post('/admins/newAdmin', async (req, res)=>{
    const admin = new Admin(req.body);
    await admin.save();
    res.render('admins/adminView', {admin});
});

app.post('/agents/newAgent', async (req, res)=>{
    const agent = new Agent.Agent(req.body);
    await agent.save();
    res.render('agents/agentView', {agent});
});

app.post('/employees/newEmployee', async (req, res)=>{
    const employee = new Employee(req.body);
    await employee.save();
    res.render('employees/employeeView', {employee});
});

app.post('/clients/newClient', async (req, res)=>{
    const client = new Client(req.body);
    await client.save();
    res.render('clients/clientView', {client});
});

app.post('/bikes/newBike', async (req, res)=>{
    const bike = new Bike(req.body);
    await bike.save();
    res.render('bikes/bikeView', {bike});
});

app.post('/stands/newstand', async (req, res)=>{
    const stand = new Stand(req.body);
    await stand.save();
    res.render('stands/standView', {stand});
});

app.post('/histories/newHistory', async (req, res)=>{
    const history = new History(req.body);
    await History.save();
    res.render('histories/historyView', {history});
});

app.get('/admins/:id', async (req, res) => {
    const {id} = req.params;
    const admin = await Admin.findOne({adminID: id});
    res.render('admins/adminView', {admin});
});

app.get('/agents/:id', async (req, res) => {
    const {id} = req.params;
    const agent = await Agent.Agent.findOne({agentID: id});
    res.render('agents/agentView', {agent});
});

app.get('/employees/:id', async (req, res) => {
    const {id} = req.params;
    const employee = await Employee.findOne({employeeID: id});
    res.render('employees/employeeView', {employee});
});

app.get('/clients/:id', async (req, res) => {
    const {id} = req.params;
    const client = await Client.findOne({clientID: id});
    res.render('clients/clientView', {client});
});

app.get('/bikes/:id', async (req, res) => {
    const {id} = req.params;
    const bike = await Bike.findOne({bikeID: id});
    res.render('bikes/bikeView', {bike});
});

app.get('/stands/:id', async (req, res) => {
    const {id} = req.params;
    const stand = await Stand.findOne({standID: id});
    res.render('stands/standView', {stand});
});

app.get('/histories/:id', async (req, res) => {
    const {id} = req.params;
    const history = await History.findOne({historyID: id});
    res.render('histories/historyView', {history});
});

app.get('/admins/:id/edit', async (req, res) => {
    const {id} = req.params;
    const admin = await Admin.findOne({adminID: id});
    res.render('admins/adminEdit', {admin});
});

app.get('/agents/:id/edit', async (req, res) => {
    const {id} = req.params;
    const agent = await Agent.Agent.findOne({agentID: id});
    res.render('agents/agentEdit', {agent});
});

app.get('/employees/:id/edit', async (req, res) => {
    const {id} = req.params;
    const employee = await Employee.findOne({employeeID: id});
    res.render('employees/employeeEdit', {employee});
});

app.get('/clients/:id/edit', async (req, res) => {
    const {id} = req.params;
    const client = await Client.findOne({clientID: id});
    res.render('clients/clientEdit', {client});
});

app.get('/bikes/:id/edit', async (req, res) => {
    const {id} = req.params;
    const bike = await Bike.findOne({bikeID: id});
    res.render('bikes/bikeEdit', {bike});
});

app.get('/stands/:id/edit', async (req, res) => {
    const {id} = req.params;
    const stand = await Stand.findOne({standID: id});
    res.render('stands/standEdit', {stand});
});

app.get('/histories/:id/edit', async (req, res) => {
    const {id} = req.params;
    const history = await History.findOne({historyID: id});
    res.render('histories/historyEdit', {history});
});

app.put('/admins/:id', async (req, res)=>{
    const {id} = req.params;
    await Admin.updateOne({adminID: id}, req.body, {runValidators: true, new: true});
    const admin = await Admin.findOne({adminID : id});
    res.render('admins/adminView', {admin});
});

app.put('/agents/:id', async (req, res)=>{
    const {id} = req.params;
    await Agent.Agent.updateOne({agentID: id}, req.body, {runValidators: true, new: true});
    const agent = await Agent.Agent.findOne({agentID : id});
    res.render('agents/agentView', {agent});
});

app.put('/employees/:id', async (req, res)=>{
    const {id} = req.params;
    await Employee.updateOne({employeeID: id}, req.body, {runValidators: true, new: true});
    const employee = await Employee.findOne({employeeID : id});
    res.render('employees/employeeView', {employee});
});

app.put('/clients/:id', async (req, res)=>{
    const {id} = req.params;
    await Client.updateOne({clientID: id}, req.body, {runValidators: true, new: true});
    const client = await Client.findOne({clientID : id});
    res.render('clients/clientView', {client});
});

app.put('/bikes/:id', async (req, res)=>{
    const {id} = req.params;
    await Bike.updateOne({bikeID: id}, req.body, {runValidators: true, new: true});
    const bike = await Bike.findOne({bikeID : id});
    res.render('bikes/bikeView', {bike});
});

app.put('/stands/:id', async (req, res)=>{
    const {id} = req.params;
    await Stand.updateOne({standID: id}, req.body, {runValidators: true, new: true});
    const stand = await Stand.findOne({standID : id});
    res.render('stands/standView', {stand});
});

app.put('/histories/:id', async (req, res)=>{
    const {id} = req.params;
    await History.updateOne({historyID: id}, req.body, {runValidators: true, new: true});
    const history = await History.findOne({historyID : id});
    res.render('histories/historyView', {history});
});

app.delete('/admins/:id', async (req, res)=>{
    const {id} = req.params;
    await Admin.deleteOne({adminID : id});
    res.redirect('/admins');
});

app.delete('/agents/:id', async (req, res)=>{
    const {id} = req.params;
    await Agent.Agent.deleteOne({agentID : id});
    res.redirect('/agents');
});

app.delete('/employees/:id', async (req, res)=>{
    const {id} = req.params;
    await Employee.deleteOne({employeeID : id});
    res.redirect('/employees');
});

app.delete('/clients/:id', async (req, res)=>{
    const {id} = req.params;
    await Client.deleteOne({clientID : id});
    res.redirect('/clients');
});

app.delete('/bikes/:id', async (req, res)=>{
    const {id} = req.params;
    await Bike.deleteOne({bikeID : id});
    res.redirect('/bikes');
});

app.delete('/stands/:id', async (req, res)=>{
    const {id} = req.params;
    await Stand.deleteOne({standID : id});
    res.redirect('/stands');
});

app.delete('/histories/:id', async (req, res)=>{
    const {id} = req.params;
    await History.deleteOne({historyID : id});
    res.redirect('/histories');
});

app.listen(3000, ()=>{
    console.log('Serving on port 3000');
});