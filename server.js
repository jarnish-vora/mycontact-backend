const express = require('express');
const errorHandler = require('./middleware/errorhandler');
const { connect } = require('mongoose');
const connectdb = require('./config/dbConnection');
const dotenv = require('dotenv').config();


connectdb();
const app = express();


const port = process.env.PORT || 5000;

app.use(express.json());
app.use('/api/contacts', require('./routes/contactsRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use(errorHandler);

app.listen(port, () => {
    console.log(`Server is running on ${port}`);
});