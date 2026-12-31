import mongoose from 'mongoose'
import { config } from './config.js'


export async function connectDB(){
    try {
        await mongoose.connect(config.mongoUri);
        console.log("MongoDB connected")
    } catch (e) {
        console.error("MongoDB connection failed:", e.message);
        process.exit(1);
    }
}
export async function disconnectDB(){
    try {
        await mongoose.disconnect();
        console.log("MongoDB Disconnected")
    } catch (e) { 
        console.error("MongoDB disconnection failed: ", e.message)
    }    
}

export function isDBConnected(){
    if (mongoose.connection.readyState === 1) {
        return "Connected"
    }
    else return "Disconnected"
}