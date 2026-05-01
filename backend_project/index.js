const express=require('express');
const cors=require('cors');
const jwt=require('jsonwebtoken');
const { connectToDatabase } = require('./database');

const sparePartsRoutes = require('./routes/spare-parts');
const stockInRoutes = require('./routes/stock-in');
const stockOutRoutes = require('./routes/stock-out');
const loginRoutes = require('./routes/login');


// Create an express application
const app=express();

connectToDatabase();

app.use(cors());
app.use(express.json());

// Home route
app.get('/',(req,res)=>{
    res.send('Welcome to Stock Inventory Management System (SIMS) API');
});

// Spare parts routes
app.use('/spare-parts', sparePartsRoutes);
// Stock-in routes
app.use('/stock-in', stockInRoutes);
// Stock-out routes
app.use('/stock-out', stockOutRoutes);
app.use('/login', require('./routes/login'));

app.listen(5000, () => {
    console.log('Server is running on port 5000');
});

