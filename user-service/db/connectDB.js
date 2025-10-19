import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    // Use the Docker service name 'mongodb' instead of 'localhost'
    const mongoUri = process.env.MONGO_URI || 'mongodb://mongodb:27017/userdb';
    
    await mongoose.connect(mongoUri);
    
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection failed:', error);
    process.exit(1);
  }
};

export default connectDB;