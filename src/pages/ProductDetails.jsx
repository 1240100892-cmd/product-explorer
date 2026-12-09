
import { useEffect, useState, useContext } from 'react'
import { useParams, Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'

function ProductDetails() {
  const { id } = useParams()
  const { dispatch } = useContext(CartContext)

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [added, setAdded] = useState(false)

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(`https://dummyjson.com/products/${id}`)

        if (!response.ok) {
          throw new Error('Product not found')
        }

        const data = await response.json()
        setProduct(data)
      } catch (err) {
        console.error('Product fetch error:', err)
        setError('Unable to load product details.')
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  function handleAddToCart() {
    dispatch({
      type: 'ADD_TO_CART',
      payload: product,
    })

    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  if (loading) {
    return <p className="p-6">Loading product details...</p>
  }

  if (error) {
    return <p className="p-6 text-red-600">{error}</p>
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <Link to="/" className="mb-6 inline-block text-blue-800 hover:underline">
        Back to Products
      </Link>

      <div className="mx-auto grid max-w-4xl gap-8 rounded-lg bg-white p-6 shadow-md md:grid-cols-2">
        <img
          src={product.images?.[0] || product.thumbnail}
          alt={product.title}
          className="h-80 w-full object-contain"
          onError={(event) => {
            event.currentTarget.onerror = null
            event.currentTarget.src = product.thumbnail
          }}
        />

        <div>
          <h2 className="mb-3 text-3xl font-bold">{product.title}</h2>

          <p className="mb-3 text-gray-500">{product.category}</p>

          <p className="mb-4 text-2xl font-bold text-blue-800">
            ${product.price}
          </p>

          <p className="text-gray-700">{product.description}</p>

          <button
            onClick={handleAddToCart}
            className="mt-6 rounded-lg bg-blue-800 px-6 py-3 font-semibold text-white hover:bg-blue-900"
          >
            {added ? 'Added to Cart!' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </main>
  )
}

export default ProductDetails
