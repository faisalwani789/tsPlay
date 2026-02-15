import express from 'express'
import dotenv from 'dotenv'


dotenv.config();
const PORT = process.env.PORT;
const app = express();
import userRouter from './routes/auth.routes.js'

app.use('/users',userRouter)
app.listen(PORT, () => {
    console.log('listening to port' + PORT);
});