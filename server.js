require('dotenv').config();
const express = require('express');
const cors = require('cors');
const apiService = require('./core/apiService');

const app = express();
app.use(cors());
app.use(express.static('public'));

app.get('/api/user', apiService.getUserData);

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
