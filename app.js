// app.js
const express = require('express');
const bodyParser = require('body-parser');
const bookingsRouter = require('./routes/bookings');
const adminRouter = require('./routes/admin');
const { startExpiryWorker } = require('./workers/expiryWorker');
require('dotenv').config();

const app = express();
app.use(bodyParser.json());

app.use('/admin', adminRouter);
app.use('/api', bookingsRouter);

app.get('/', (req, res) => res.send('Ticket Booking System is running'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on ${PORT}`);
  startExpiryWorker();
});
