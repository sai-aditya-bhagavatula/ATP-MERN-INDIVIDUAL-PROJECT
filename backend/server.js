import express from 'express'
import http from 'http'
import { Server } from 'socket.io'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import authRoutes from './routes/authRoutes.js'
import postRoutes from './routes/postRoutes.js'
import commentRoutes from './routes/commentRoutes.js'
import socketHandler from './sockets/socketHandler.js'
 
dotenv.config()
connectDB()
 
const app = express()
const server = http.createServer(app)
 
// Socket.IO setup
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    methods: ['GET', 'POST']
  }
})
 
// Make io accessible in routes via req.io
app.use((req, _res, next) => { req.io = io; next() })
 
// Middleware
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }))
app.use(express.json())
 
// Routes
app.use('/api/auth',     authRoutes)
app.use('/api/posts',    postRoutes)
app.use('/api/comments', commentRoutes)
 
// Health check
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }))
 
// Socket handler
socketHandler(io)
 
const PORT = process.env.PORT || 5000
server.listen(PORT, () => console.log(`Server running on port ${PORT}`))
 