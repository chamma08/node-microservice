import express from 'express';
import dotenv from 'dotenv';
import Start from './consumer/notiConsumer.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3002;

app.use(express.json());

app.listen(port, () => {
  console.log(`Notification service running on port ${port}`);
  Start();
});
