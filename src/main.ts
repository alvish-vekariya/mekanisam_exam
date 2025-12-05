import express from 'express';
import { config } from './config/config';
import { connectDB } from './libs';
import { authroutes } from './routes';
const app = express();
const port = config.port || 3000;
app.use(express.json());
app.use('/auth', authroutes.default);
app.use('/books', authroutes.default);
app.listen(port, async ()=>{
    await connectDB();
    console.log(`server is connected on ${port}!`)
});