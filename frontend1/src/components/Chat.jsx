
import { useEffect, useState } from 'react';
import socket from '../socket';

const Chat = () => {
    const [receiverId, setReceiverId] = useState('');
    const [content, setContent] = useState('');
    const [messages, setMessages] = useState([]);
    const [connected, setConnected] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const handleConnect = () => {
            setConnected(true);
            setError('');
        };

        const handleDisconnect = () => {
            setConnected(false);
        };

        const handleReceiveMessage = (message) => {
            setMessages((previous) => [...previous, message]);
        };

        const handleConnectError = (err) => {
            setConnected(false);
            setError(err.message || 'Unable to connect to chat');
        };

        socket.on('connect', handleConnect);
        socket.on('disconnect', handleDisconnect);
        socket.on('connect_error', handleConnectError);
        socket.on('receive_msg', handleReceiveMessage);

        socket.connect();

        return () => {
            socket.off('connect', handleConnect);
            socket.off('disconnect', handleDisconnect);
            socket.off('connect_error', handleConnectError);
            socket.off('receive_msg', handleReceiveMessage);
            socket.disconnect();
        };
    }, []);

    const sendMessage = () => {
        if (!receiverId.trim() || !content.trim()) {
            setError('Enter receiver ID and message');
            return;
        }

        if (!connected) {
            setError('Chat is not connected. Please login again.');
            return;
        }

        setError('');

        socket.emit(
            'chat_message',
            {
                receiverId: receiverId.trim(),
                content: content.trim()
            },
            (response) => {
                if (response?.success) {
                    setMessages((previous) => [
                        ...previous,
                        response.message
                    ]);
                    setContent('');
                } else {
                    setError(response?.message || 'Message sending failed');
                }
            }
        );
    };

    return (
        <main className="max-w-2xl mx-auto mt-10 p-6">
            <section className="bg-white rounded-xl shadow-lg p-6">
                <h1 className="text-2xl font-bold mb-4">
                    One-to-One Chat
                </h1>

                <p className="mb-4">
                    Status:{' '}
                    <span className={connected ? 'text-green-600' : 'text-red-600'}>
                        {connected ? 'Connected' : 'Disconnected'}
                    </span>
                </p>

                <label className="block font-medium mb-2">
                    Receiver User ID
                </label>

                <input
                    type="text"
                    placeholder="Enter receiver MongoDB user ID"
                    value={receiverId}
                    onChange={(e) => setReceiverId(e.target.value)}
                    className="w-full border rounded-lg p-3 mb-4"
                />

                <div className="border rounded-lg h-80 overflow-y-auto p-4 mb-4 space-y-3">
                    {messages.length === 0 ? (
                        <p className="text-gray-500 text-center mt-24">
                            No messages yet
                        </p>
                    ) : (
                        messages.map((message, index) => (
                            <div
                                key={message._id || index}
                               className="bg-blue-200 border border-blue-400 text-gray-900 rounded-lg p-3 shadow-sm"
                            >
                                <p className="break-words">
                                    {message.content}
                                </p>
                            </div>
                        ))
                    )}
                </div>

                <div className="flex gap-2">
                    <input
                        type="text"
                        placeholder="Type your message..."
                        value={content}
                        maxLength={2000}
                        onChange={(e) => setContent(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') sendMessage();
                        }}
                        className="flex-1 min-w-0 border rounded-lg p-3"
                    />

                    <button
                        type="button"
                        onClick={sendMessage}
                        disabled={!connected || !receiverId.trim() || !content.trim()}
                        className="bg-[#2563eb] text-white px-5 rounded-lg hover:bg-[#1d4ed8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93c5fd] focus-visible:ring-offset-2 disabled:bg-[#94a3b8] disabled:text-white disabled:opacity-100"
                    >
                        Send
                    </button>
                </div>

                {error && (
                    <p className="text-red-600 text-sm mt-3">
                        {error}
                    </p>
                )}
            </section>
        </main>
    );
};

export default Chat;
