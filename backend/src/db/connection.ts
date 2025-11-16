import mongoose from 'mongoose';
import {getDatabase} from "@/utils/";

const DATABASE = getDatabase();

export const connectDatabase = async (): Promise<void> => {
  try {
    await mongoose.connect(DATABASE);
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
};
