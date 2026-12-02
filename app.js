const express = require('express');
const dotenv = require('dotenv');

// 1. Load environment variables first
dotenv.config();

const requestLogger = require('./middleware/logger');
const productRoutes = require('./routes/routes');

const app = express();
const port = process.env.PORT || 3001;

// 2. Essential Middleware
app.use(express.json());
app.use(requestLogger);

// 3. Routes
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'UP', service: process.env.SERVICE_NAME });
});

app.use('/api/products', productRoutes);

// 4. Error Handling (Must be after all routes)
app.use((err, req, res, next) => {
    console.error(`[ID:${req.requestId}]`, err.stack);
    res.status(500).json({ message: 'Internal Server Error' });
});

// 5. Start Server
app.listen(port, () => {
    console.log(`${process.env.SERVICE_NAME || 'Product Service'} running on http://localhost:${port}`);
});