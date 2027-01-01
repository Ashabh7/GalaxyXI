import express from 'express';
import cors from 'cors';
import formationRoutes from './routes/formation.routes.js';
import draftRoutes from './routes/draft.routes.js';
import authRoutes from './routes/auth.routes.js';
import { checkDatabaseConnection } from './config/database.js';
const app = express();

app.use(cors());
app.use(express.json());

// API health check
app.get('/api/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'GalaxyXI API is running',
  });
});

app.use('/api/formations', formationRoutes);
app.use('/api/drafts', draftRoutes);
app.use('/api/auth', authRoutes);

// Database health check
app.get('/api/health/db', async (_req, res) => {
  try {
    await checkDatabaseConnection();

    res.status(200).json({
      success: true,
      message: 'PostgreSQL connected successfully',
    });
  } catch (error) {
    console.error('Database health check failed:', error);

    res.status(503).json({
      success: false,
      message: 'Database connection failed',
    });
  }
});

export default app;