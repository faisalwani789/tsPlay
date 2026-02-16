import express from 'express'
import dotenv from 'dotenv'
import {  TodoRoutes } from './routes/todo.routes.js';

dotenv.config();
const PORT = process.env.PORT;
const app = express();
app.use(express.json())

const todoRoutes=new TodoRoutes()

app.use('/todos',todoRoutes.router)
app.listen(PORT, () => {
    console.log('listening to port' + PORT);
});