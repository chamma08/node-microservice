import express from 'express';
import connectDB from './db/connectDB.js';
import taskRoutes from './routes/taskRoutes.js';
import ConnectRabbitMQWithRetry from './producer/notiProducer.js';
import dotenv from 'dotenv';

const app = express();

dotenv.config();

app.use(express.json());

const port = process.env.PORT || 3001;

connectDB();

app.use("/api/tasks", taskRoutes);

app.listen(port, () => {
  console.log(`Task service is running on port ${port}`);
  ConnectRabbitMQWithRetry();
});