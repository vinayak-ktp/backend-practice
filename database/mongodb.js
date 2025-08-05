import mongoose from "mongoose";
import { NODE_ENV, MONGO_URI } from "../config/env.js";

if (!MONGO_URI) {
    throw new Error(
        message = "please define the MONGO_URI inside your .env.<development/production>.local"
    )
}

const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log(`connected to Database in ${NODE_ENV} mode`)
    } catch (error) {
        console.log("Error in connecting with Database", error);
        process.exit(1);
    }
}

export default connectDB;