const express = require('express');
const app = express();
const path = require('path');

const userRoutes = require('./routes/register');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
app.use('/', userRoutes);

module.exports = app;
