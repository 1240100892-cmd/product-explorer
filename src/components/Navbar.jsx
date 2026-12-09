
import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'

function Navbar() {
  const { cart } = useContext(CartContext)

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  return (
    <nav className="bg-blue-800 text-white p-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold">
        Product Explorer
      </Link>

      <Link
        to="/cart"
        className="bg-white text-blue-800 px-4 py-2 rounded"
      >
        Cart ({totalItems})
      </Link>
    </nav>
  )
}

export default Navbar


