
require('dotenv').config();

const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const connectDB = require('./config/db');
const helmet = require('helmet');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const errorHandler = require('./middleware/errorMiddleware');
const initializeChatSocket = require('./sockets/chatSocket');

const app = express();

app.use(helmet());

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.use('/auth', require('./routes/authRoutes'));
app.use('/tasks', require('./routes/taskRoutes'));
app.use('/uploads', require('./routes/uploadRoutes'));
app.use('/ai', require('./routes/aiRoutes'));

app.get('/', (req, res) => {
    res.send('Get API working');
});

app.get('/api', (req, res) => {
    console.log(res.getHeaders());
    res.send('Get API working');
});

app.use(errorHandler);

const httpServer = http.createServer(app);

const io = new Server(httpServer, {
    cors: {
        origin: 'http://localhost:5173',
        credentials: true
    }
});

initializeChatSocket(io);

const startServer = async () => {
    try {
        await connectDB();

        httpServer.listen(3000, () => {
            console.log('Server running on port 3000');
            console.log('Socket.IO server is ready');
        });

    } catch (error) {
        console.error('Failed to connect to the database:', error);
        process.exitCode = 1;
    }
};

startServer();
