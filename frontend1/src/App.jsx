import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';

import Home from './pages/Home';
import About from './pages/About';
import Service from './pages/Service';
import Contact from './pages/Contact';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Task from './pages/Task';
import Login from './components/Login';
import Register from './components/Register';
import AIChat from './pages/AIChat';
import Chat from './components/Chat';
import SocketDemo from './SocketDemo';
import SendMessage from './SendMessage';

const App = () => {
    return (
        <>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/task" element={<Task />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/about" element={<About />} />
                <Route path="/service" element={<Service />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/products" element={<Products />} />
                <Route path="/ai" element={<AIChat />} />
                <Route path="/chat" element={<Chat />} />
                <Route path="/socket-demo" element={<SocketDemo />} />
                <Route path="/send-message" element={<SendMessage />} />
                <Route
                    path="/productDetails/:id"
                    element={<ProductDetails />}
                />
            </Routes>
        </>
    );
};

export default App;
