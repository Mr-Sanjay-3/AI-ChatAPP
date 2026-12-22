import {createServer} from 'http';
import { app } from './app.js';
import dotenv from 'dotenv';
dotenv.config();
const PORT = process.env.PORT;



const server =createServer(app)
server.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`)
})


