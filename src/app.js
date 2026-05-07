require('dotenv').config();
const express = require('express');
const cors = require('cors');

const routes = require('./routes/attendance.routes');
const connectDB = require('./config/db');

const app = express();

// DB Connection
connectDB();

app.use(cors());
app.use(express.json());

app.get('/hi', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Attendance API is running'
  });
});

app.use('/api', routes);

module.exports = app;