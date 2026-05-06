const express = require('express');

const app = express();

// IMPORT ROUTES
const notificationRoutes = require('./routes/notificationRoutes');

app.use(express.json());

// USE ROUTES
app.use('/', notificationRoutes);

app.listen(3000, () => {
    console.log('Server running on port 3000');
});