
import axios from 'axios'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Products = () => {
    const [products, setProducts] = useState([])

    const getProducts = async () => {
        try {
            const response = await axios.get(
                'https://fakestoreapi.com/products'
            )
            setProducts(response.data)
        } catch (error) {
            console.error('Error fetching products:', error)
        }
    }

    useEffect(() => {
        getProducts()
    }, [])

    return (
        <main className="content-page">
            <section className="page-heading">
                <h1>Our Products</h1>
                <p>Explore our latest products and collections.</p>
            </section>

            <div className="products-grid">
                {products.map((product) => (
                    <div className="product-card" key={product.id}>
                        <div className="product-image">
                            <img
                                src={product.image}
                                alt={product.title}
                            />
                        </div>

                        <div className="product-info">
                            <h3>{product.title}</h3>
                            <p className="product-price">
                                ${product.price}
                            </p>

                            <Link
                                to={`/productDetails/${product.id}`}
                                className="product-button"
                            >
                                View Details
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    )
}

export default Products
