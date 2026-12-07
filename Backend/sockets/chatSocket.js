
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');

const Message = require('../models/Message');
const User = require('../models/User');

const parseCookies = (cookieHeader = '') => {
    return Object.fromEntries(
        cookieHeader.split(';').map((item) => {
            const index = item.indexOf('=');

            if (index === -1) {
                return ['', ''];
            }

            const key = item.slice(0, index).trim();
            const value = item.slice(index + 1).trim();

            try {
                return [key, decodeURIComponent(value)];
            } catch {
                return [key, value];
            }
        }).filter(([key]) => key)
    );
};

const initializeChatSocket = (io) => {
    io.use((socket, next) => {
        try {
            const cookies = parseCookies(
                socket.request.headers.cookie || ''
            );

            const token = cookies.token;

            if (!token) {
                return next(
                    new Error('Authentication required. Please login.')
                );
            }

            if (!process.env.JWT_SECRET) {
                return next(
                    new Error('Server authentication configuration error')
                );
            }

            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET
            );

            if (
                !decoded.id ||
                !mongoose.Types.ObjectId.isValid(decoded.id)
            ) {
                return next(new Error('Invalid user token'));
            }

            socket.userId = decoded.id;

            next();
        } catch (error) {
            next(new Error('Invalid or expired token'));
        }
    });

    io.on('connection', (socket) => {
        console.log('Authenticated chat user connected:', socket.userId);

        socket.join(`user:${socket.userId}`);

        socket.on('chat_message', async (data, callback) => {
            try {
                const { receiverId, content } = data || {};

                if (
                    !receiverId ||
                    !mongoose.Types.ObjectId.isValid(receiverId)
                ) {
                    return callback?.({
                        success: false,
                        message: 'Invalid receiver ID'
                    });
                }

                if (
                    typeof content !== 'string' ||
                    !content.trim()
                ) {
                    return callback?.({
                        success: false,
                        message: 'Message cannot be empty'
                    });
                }

                if (content.trim().length > 2000) {
                    return callback?.({
                        success: false,
                        message: 'Message cannot exceed 2000 characters'
                    });
                }

                if (receiverId === socket.userId.toString()) {
                    return callback?.({
                        success: false,
                        message: 'You cannot message yourself'
                    });
                }

                const receiverExists = await User.exists({
                    _id: receiverId
                });

                if (!receiverExists) {
                    return callback?.({
                        success: false,
                        message: 'Receiver does not exist'
                    });
                }

                const message = await Message.create({
                    sender: socket.userId,
                    receiver: receiverId,
                    content: content.trim()
                });

                io.to(`user:${receiverId}`).emit(
                    'receive_msg',
                    message
                );

                callback?.({
                    success: true,
                    message
                });
            } catch (error) {
                console.error('Chat message error:', error.message);

                callback?.({
                    success: false,
                    message: 'Failed to send message'
                });
            }
        });

        socket.on('disconnect', () => {
            console.log('Chat user disconnected:', socket.userId);
        });
    });
};

module.exports = initializeChatSocket;
