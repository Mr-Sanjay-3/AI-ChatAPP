import express from 'express';
import "dotenv/config";
import cors from "cors";


// console.log(process.env.MONGODB_URL)
const { ConnectDB } = await import("./config/db.js");
ConnectDB();

// Routes
import userRoutes from './routes/userRoutes.route.js';
import authRoutes from './routes/authRoutes.routes.js';
import chatRoutes from './routes/chatRoutes.route.js'

export const app = express();

app.use(express.json())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);

app.use('/api', userRoutes);

app.use('/api', chatRoutes)





