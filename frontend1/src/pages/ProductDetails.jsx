
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { Card } from '@/components/ui/card'

const ProductDetails = () => {
    const { id } = useParams()

    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)

    const selectedId = id || localStorage.getItem('selectedProductId')

    const getProduct = async () => {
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

    useEffect(() => {
        if (id) {
            localStorage.setItem('selectedProductId', id)
        }

        if (selectedId) {
            getProduct()
        } else {
            setLoading(false)
            setProduct(null)
        }
    }, [id])

    if (loading) {
        return <p className="text-center mt-10">Loading product...</p>
    }

    if (!product) {
        return (
            <div className="text-center mt-10">
                <h1 className="text-2xl font-bold">Product Details</h1>
                <p className="mt-3">
                    Please select a product from the Products page using View Details.
                </p>
            </div>
        )
    }

    return (
        <div className="p-6">
            <Card className="flex flex-col gap-6 p-6">
                <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-70 object-contain"
                />

                <h1 className="text-4xl font-extrabold">
                    {product.title}
                </h1>

                <h2>Price: ${product.price}</h2>

                <p>{product.description}</p>
            </Card>
        </div>
    )
}

export default ProductDetails
