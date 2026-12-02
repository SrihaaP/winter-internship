
import { Link, useNavigate } from "react-router-dom"
import api from "../services/api"

const Navbar = () => {
  const navigate = useNavigate()

  const handleProductDetails = () => {
    const selectedId = localStorage.getItem("selectedProductId")

    if (selectedId) {
      navigate(`/productDetails/${selectedId}`)
    } else {
      navigate("/productDetails")
    }
  }

  const handleLogout = async () => {
    try {
      const response = await api.post("/auth/logout")

      sessionStorage.removeItem("isLoggedIn")

      alert(response.data.msg || "Logout successful")
      navigate("/login")

    } catch (error) {
      console.error("Logout error:", error)
      alert(error.response?.data?.msg || "Logout failed")
    }
  }

  return (
    <nav className="relative z-50">
      <div className="flex flex-wrap justify-center items-center gap-5 bg-blue-400 text-amber-50 text-lg p-4 rounded-2xl mx-3 my-2">

        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/service">Service</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/products">Products</Link>
        <Link to="/task">Tasks</Link>

        <button type="button" onClick={handleProductDetails}>
          Product Details
        </button>

        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>

        <button
          type="button"
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg cursor-pointer"
        >
          Logout
        </button>

      </div>
    </nav>
  )
}

export default Navbar
