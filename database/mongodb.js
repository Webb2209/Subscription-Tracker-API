import mongoose from "mongoose";

import { DB_URI, NODE_ENV } from "../config/env.js";

if (!DB_URI) {
    throw new Error('Please define the MONGODB_URI in environment variable inside .env.<development/production>.local');
}

const connectToDatabase = async () => {
    try {
        await mongoose.connect(DB_URI);
        if (NODE_ENV !== 'test') {
            console.log(`Connected to MongoDB Database in ${NODE_ENV} mode`);
        }
    } catch (error) {
        console.error('Error connecting to MongoDB Database:', error);
        process.exit(1);
    }
}

export default connectToDatabase;
