import express from 'express';
import mongoose from 'mongoose';
import 'dotenv/config';
import authRoutes from './routes/authRoutes';

const app = express();
app.use(express.json());

async function connectDb(){
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB Connected")
    } catch (error) {
        console.log(error);
    }
}

app.get('/', (req,res)=>{
    res.send("Task manager API running")
})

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