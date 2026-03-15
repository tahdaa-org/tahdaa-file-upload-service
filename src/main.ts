import express from 'express';
import cors from 'cors';
import { errorHandler, getVariable, getApiUrl } from './utils';
import { fileUploadRouter } from './fileUploadService/routes/fileUpload.routes';
import { healthRouter } from './healthService/routes/health.routes';

const app = express();
const PORT = getVariable('PORT');

// CORS middleware
app.use(
  cors({
    origin: [
      'http://localhost:3000',
      'http://localhost:3001',
      'https://www.tahdaa.com',
      'https://tahdaa.com',
    ],
    optionsSuccessStatus: 200,
    credentials: true,
  })
);

// Express parser middlewares
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Routes
app.use('/api/files', fileUploadRouter);
app.use('/health', healthRouter);

// 404 handler
app.all('*', (req, res) => {
  res.status(404).json({
    errors: [{ message: 'Route not found' }],
  });
});

// Error handling middleware
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Tahdaa File Upload Service listening on port ${PORT}`);
  console.log(`Health check: ${getApiUrl()}/health`);
});