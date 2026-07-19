// backend/server.js
require('dotenv').config({ path: __dirname + '/../.env' });

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// =======================
// CORS Configuration
// =======================
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests without Origin (curl, Postman, health checks)
    if (!origin) {
      return callback(null, true);
    }

    // Allow localhost
    if (origin.includes('localhost')) {
      return callback(null, true);
    }

    // Allow all Vercel deployments
    if (origin.endsWith('.vercel.app')) {
      return callback(null, true);
    }

    // Allow any HTTP/HTTPS origin (useful during development)
    if (/^https?:\/\/.+/.test(origin)) {
      return callback(null, true);
    }

    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true
}));

// Middleware
app.use(express.json());

// MongoDB Connection
const MONGODB_URI =
  process.env.MONGODB_URI ||
  'mongodb+srv://expensly_admin:expensly123@cluster0.t1nfshd.mongodb.net/expensly?retryWrites=true&w=majority';

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Routes
const authRoutes = require('./routes/auth');
const transactionRoutes = require('./routes/transactions');
const budgetRoutes = require('./routes/budgets');
const savingsRoutes = require('./routes/savings');

app.use('/api/auth', authRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/budgets', budgetRoutes);
app.use('/api/savings', savingsRoutes);

// Health Check
app.get('/', (req, res) => {
  res.json({ message: 'Expensly API is running' });
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
