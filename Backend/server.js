require('dotenv').config();

const http = require('http');
const { Server } = require('socket.io');

const app = require('./app');
const connectDB = require('./config/db');
const initializeChatSocket = require('./sockets/chatSocket');

const httpServer = http.createServer(app);

const allowedOrigins = [
    'http://localhost:5173',
    process.env.FRONTEND_URL
].filter(Boolean);

const io = new Server(httpServer, {
    cors: {
        origin: allowedOrigins,
        credentials: true
    }
});

initializeChatSocket(io);

io.on('connection', (socket) => {
    socket.emit('welcome', 'greeting from server to client');

    socket.on('send_message', (message) => {
        if (typeof message !== 'string' || !message.trim()) return;

        console.log('Demo message received:', message);

        io.emit('receive_message', message.trim());
    });
});

const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 3000;

        httpServer.listen(PORT, '0.0.0.0', () => {
            console.log(`Server running on port ${PORT}`);
            console.log('Socket.IO server is ready');
        });

    } catch (error) {
        console.error('Failed to connect to the database:', error);
        process.exitCode = 1;
    }
};

if (require.main === module) {
    startServer();
}

module.exports = { app, httpServer, io };
