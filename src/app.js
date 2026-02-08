const express = require('express');
const { errorHandler } = require('./shared/middleware/errorHandler');
const userRoutes = require('./features/users/presentation/routes');
const productRoutes = require('./features/products/presentation/routes');

const app = express();

app.use(express.json());
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use(errorHandler);

module.exports = app;
