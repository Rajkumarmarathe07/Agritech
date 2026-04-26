import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import seedDatabase from './utils/seedDatabase.js';
import authRoutes from './routes/authRoutes.js';
import cropRoutes from './routes/cropRoutes.js';
import fertilizerRoutes from './routes/fertilizerRoutes.js';
import productRoutes from './routes/productRoutes.js';
import toolRoutes from './routes/toolRoutes.js';
import dealershipRoutes from './routes/dealershipRoutes.js';
import shipmentRoutes from './routes/shipmentRoutes.js';
import alertRoutes from './routes/alertRoutes.js';
import disruptionRoutes from './routes/disruptionRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';
import honoreeRoutes from './routes/honoreeRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'API is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/crops', cropRoutes);
app.use('/api/fertilizers', fertilizerRoutes);
app.use('/api/products', productRoutes);
app.use('/api/tools', toolRoutes);
app.use('/api/dealerships', dealershipRoutes);
app.use('/api/shipments', shipmentRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/disruptions', disruptionRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/wall-of-fame', honoreeRoutes);
app.use('/api/orders', orderRoutes);

app.use(notFound);
app.use(errorHandler);

const startServer = async () => {
  await connectDB();
  await seedDatabase();

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
};

startServer();
