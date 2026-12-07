
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <nav className="w-[75%] max-w-[960px] mx-auto mt-8 bg-blue-500 p-4 flex flex-wrap justify-start items-center gap-5">
            <Link to="/" className="text-white no-underline">Home</Link>
            <Link to="/task" className="text-white no-underline">Task</Link>
            <Link to="/ai" className="text-white no-underline">AI</Link>
            <Link to="/chat" className="text-white no-underline">Chat</Link>
            <Link to="/about" className="text-white no-underline">About</Link>
            <Link to="/service" className="text-white no-underline">Service</Link>
            <Link to="/contact" className="text-white no-underline">Contact</Link>
            <Link to="/products" className="text-white no-underline">Products</Link>
            <Link to="/productDetails/1" className="text-white no-underline">Product Details</Link>
            <Link to="/login" className="text-white no-underline">Log in</Link>
            <Link to="/register" className="text-white no-underline">Register</Link>
        </nav>
    )
}

export default Navbar
