
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'

const ProductDetails = () => {
    const { id } = useParams()

    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const selectedId = id || localStorage.getItem('selectedProductId')

        if (id) {
            localStorage.setItem('selectedProductId', id)
        }

        const getProduct = async () => {
            if (!selectedId) {
                setProduct(null)
                setLoading(false)
                return
            }

            try {
                setLoading(true)

                const response = await axios.get(
                    `https://fakestoreapi.com/products/${selectedId}`
                )

                setProduct(response.data)
            } catch (error) {
                console.error('Error fetching product:', error)
                setProduct(null)
            } finally {
                setLoading(false)
            }
        }

        getProduct()
    }, [id])

    if (loading) {
        return <p className="text-center mt-10">Loading product...</p>
    }

    if (!product) {
        return (
            <div className="content-page page-heading">
                <h1>Product Details</h1>
                <p>Please select a product from the Products page.</p>
            </div>
        )
    }

    return (
        <main className="content-page">
            <section className="page-heading">
                <h1>Product Details</h1>
            </section>

            <div className="product-details-card">
                <div className="details-image">
                    <img src={product.image} alt={product.title} />
                </div>

                <div className="details-info">
                    <h2>{product.title}</h2>

                    <p className="details-price">
                        ${product.price}
                    </p>

                    <p>{product.description}</p>

                    <p>
                        Category: {product.category}
                    </p>

                    <p>
                        Rating: {product.rating?.rate} / 5
                    </p>

                    <Link to="/products" className="product-button">
                        Back to Products
                    </Link>
                </div>
            </div>
        </main>
    )
}

export default ProductDetails
