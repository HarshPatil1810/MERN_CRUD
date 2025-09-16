require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const itemRoutes = require('./routes/itemRoutes');
const errorHandler = require('./middleware/errorHandler');


const app = express();


// connect DB
connectDB();


// middleware
app.use(cors());
app.use(express.json());


// routes
app.use('/api/items', itemRoutes);


// health
app.get('/health', (req, res) => res.json({ status: 'ok' }));


// error handler
app.use(errorHandler);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));