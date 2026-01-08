const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { initDB } = require('./db/database');

// Import routes
const profileRoutes = require('./routes/profile');
const applicationsRoutes = require('./routes/applications');
const skillsRoutes = require('./routes/skills');
const tasksRoutes = require('./routes/tasks');
const logsRoutes = require('./routes/logs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true
}));
app.use(express.json());

// Initialize database
initDB();

// Routes
app.use('/api/profile', profileRoutes);
app.use('/api/applications', applicationsRoutes);
app.use('/api/skills', skillsRoutes);
app.use('/api/tasks', tasksRoutes);
app.use('/api/logs', logsRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({ status: 'IPOS Backend Running', timestamp: new Date() });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});

app.listen(PORT, () => {
  console.log(`🚀 IPOS Server running on port ${PORT}`);
});