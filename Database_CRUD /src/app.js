const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const interviewTestRoutes = require('./routes/interviewTestRoutes');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');

const app = express();

// Security middleware
app.use(helmet());

// CORS configuration
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['']
    : ['http://localhost:3001'],
  credentials: true
}));

// Logging middleware
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// API routes
app.use('/api/interview-tests', interviewTestRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Interview Tests CRUD API',
    version: '1.0.0',
    endpoints: {
      health: 'GET /api/interview-tests/health',
      getAll: 'GET /api/interview-tests',
      getById: 'GET /api/interview-tests/:id',
      create: 'POST /api/interview-tests',
      update: 'PUT /api/interview-tests/:id',
      delete: 'DELETE /api/interview-tests/:id'
    },
    documentation: 'See README.md for detailed API documentation'
  });
});

// 404 handler for undefined routes
app.use(notFoundHandler);

// Global error handler
app.use(errorHandler);

module.exports = app; 