import express from 'express';
import mongoose from 'mongoose';
import 'dotenv/config';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';

const app = express();
app.use(express.json());

// try — Executes code that might fail.
// catch — Handles the error.
// throw — Passes an error to the calling function.

async function connectDb(){
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB Connected")
}

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

async function startServer(){
    try {
        await connectDb();
        const PORT = process.env.PORT || 3000;
        app.listen(PORT, ()=>{
            console.log("Server started");
        })
    } catch (error) {
        console.log(error);
    }
}

startServer();