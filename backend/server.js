import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import userRoutes from "./routes/userRoutes.js";

dotenv.config();
const app = express();
app.use(cors());
 app.use(express.json());


 const PORT = process.env.Port || 5000;

 const connection =async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MONGODB Connected");

    }
    catch (error) {
        console.error('mpngodb connection error:',error.message);
        process.exit(1);
    }
   
 });
 app.use("/api/users".userRoutes);
 const PORT = process.env.PORT || 5000;
 app.listen (PORT , async ()=>{
    await connectDB();
    console.log("server is running on port ${PORT}");
 });