const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection - SIMPLIFIED for Mongoose 9.x
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/todo-app')
  .then(() => console.log('✅ MongoDB connected successfully!'))
  .catch(err => {
    console.log('❌ MongoDB connection error:', err.message);
    console.log('💡 TIP: Make sure MongoDB is running or use MongoDB Atlas');
  });

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Todo App Backend is running...' });
});

// Todo routes
const todoRoutes = require('./routes/todos');
app.use('/api/todos', todoRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// Start server
app.listen(port, () => {
  console.log(`🚀 Server is running on port: ${port}`);
});