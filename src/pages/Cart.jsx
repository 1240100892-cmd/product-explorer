
import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'

function Cart() {
  const { cart, dispatch } = useContext(CartContext)

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  function removeItem(id) {
    dispatch({
      type: 'REMOVE_FROM_CART',
      payload: id,
    })
  }

  function updateQuantity(id, quantity) {
    dispatch({
      type: 'UPDATE_QUANTITY',
      payload: { id, quantity },
    })
  }

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-gray-100 p-6">
        <h2 className="mb-4 text-3xl font-bold">Shopping Cart</h2>
        <p className="mb-4 text-gray-600">Your cart is empty.</p>
        <Link to="/" className="text-blue-800 hover:underline">
          Continue Shopping
        </Link>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <h2 className="mb-6 text-3xl font-bold">Shopping Cart</h2>

      <div className="mx-auto max-w-4xl space-y-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-4 rounded-lg bg-white p-4 shadow-md sm:flex-row sm:items-center"
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              className="h-24 w-24 object-contain"
            />

            <div className="flex-1">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-gray-600">${item.price}</p>

              <div className="mt-3 flex items-center gap-3">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="rounded bg-gray-200 px-3 py-1"
                >
                  -
                </button>

                <span className="font-semibold">{item.quantity}</span>

                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="rounded bg-gray-200 px-3 py-1"
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick={() => removeItem(item.id)}
              className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
            >
              Remove
            </button>
          </div>
        ))}

        <div className="rounded-lg bg-white p-5 shadow-md">
          <p className="text-xl font-bold">
            Total: ${totalPrice.toFixed(2)}
          </p>
        </div>
      </div>
    </main>
  )
}

export default Cart

