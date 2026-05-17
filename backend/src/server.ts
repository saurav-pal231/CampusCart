// backend/src/server.ts
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db';
// Load env vars
dotenv.config(); 

// Connect to database
connectDB();

const app = express();

// Middlewares
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // Body parser for JSON
app.use(express.urlencoded({ extended: true })); // Body parser for form data

// Simple test route
app.get('/api', (req, res) => {
  res.send('API is running...');
});

// --- API ROUTES WILL GO HERE ---
import authRoutes from './routes/authRoutes';
app.use('/api/auth', authRoutes);

import materialRoutes from './routes/materialRoutes';
app.use('/api/materials', materialRoutes);

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});