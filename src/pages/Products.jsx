
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import useDebounce from '../hooks/useDebounce'

function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const debouncedSearch = useDebounce(search, 500)

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true)
      setError('')

      try {
        for (let attempt = 1; attempt <= 3; attempt++) {
          try {
            const response = await fetch(
              'https://dummyjson.com/products'
            )

            if (!response.ok) {
              throw new Error(`Request failed: ${response.status}`)
            }

            const data = await response.json()
            setProducts(data.products)
            return
          } catch (err) {
            console.error(`Attempt ${attempt} failed:`, err)

            if (attempt === 3) {
              throw err
            }

            await new Promise((resolve) =>
              setTimeout(resolve, 1500)
            )
          }
        }
      } catch (err) {
        console.error('Fetch error:', err)
        setError('Unable to load products. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const categories = [
    ...new Set(products.map((product) => product.category))
  ]

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(debouncedSearch.toLowerCase())

    const matchesCategory =
      selectedCategory === 'all' ||
      product.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  if (loading) {
    return <p className="p-6">Loading products...</p>
  }

  if (error) {
    return <p className="p-6 text-red-600">{error}</p>
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <h2 className="mb-2 text-3xl font-bold">
        Explore Products
      </h2>

      <p className="mb-6 text-gray-600">
        Total products: {filteredProducts.length}
      </p>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row">
        <input
          type="text"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search products..."
          className="w-full rounded-lg border border-gray-300 bg-white p-3 outline-none focus:border-blue-600"
        />

        <select
          value={selectedCategory}
          onChange={(event) => setSelectedCategory(event.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white p-3 sm:w-64"
        >
          <option value="all">All Categories</option>

          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      {filteredProducts.length === 0 ? (
        <p className="text-gray-600">No products found.</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="block rounded-lg bg-white p-4 shadow-md transition hover:shadow-lg"
            >
              <img
                src={product.images?.[0] || product.thumbnail}
                alt={product.title}
                className="mb-4 h-48 w-full object-contain"
                onError={(event) => {
                  event.currentTarget.onerror = null
                  event.currentTarget.src = product.thumbnail
                }}
              />

              <h3 className="mb-2 text-lg font-semibold">
                {product.title}
              </h3>

              <p className="mb-2 text-sm text-gray-500">
                {product.category}
              </p>

              <p className="font-bold text-blue-800">
                ${product.price}
              </p>
            </Link>
          ))}
        </div>
      )}
    </main>
  )
}

export default Products
