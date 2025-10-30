//connecitng to MongoDB database

import mongoose from "mongoose";
import dotenv from 'dotenv';

dotenv.config();
//dotenv is npm pakcage and .config is function that reads .env file 
// and loads the variables into process.env

// console.log("MONGO URI: ", process.env.MONGO_URI);
export const connectDb = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB connected: ${conn.connection.host}`)
    }
    catch (error) {
        console.error(`Error in connecting: ${error}`);
        process.exit(1);
    }
}