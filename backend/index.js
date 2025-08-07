import express from 'express'
import dotenv from 'dotenv'
import connectToMongo from './config/db.js'
import userRouter from './route/user.js'
import commentRouter from './route/comment.js'
import videoRouter from './route/video.js'
import authRouter from './route/auth.js'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { errorHandler, sendResponse } from './errorHandler.js'
const app = express()
dotenv.config()

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))
connectToMongo()

app.use('/api/auth', authRouter)
app.use('/api/users', userRouter)
app.use('/api/comments', commentRouter)
app.use('/api/videos', videoRouter)

app.use((err, req, res, next) => {
    const status = err.status || 500;
    const message = err.message || "Something went wrong!";
    return sendResponse(res, status, message);
});

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.listen(8800, () => {
    console.log('Server started on port 8800')
    console.log(`http://localhost:8800`);
    
})