
import { createContext, useEffect, useReducer } from 'react'

export const CartContext = createContext()

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingProduct = state.find(
        (item) => item.id === action.payload.id
      )

      if (existingProduct) {
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...state, { ...action.payload, quantity: 1 }]
    }

    case 'REMOVE_FROM_CART':
      return state.filter((item) => item.id !== action.payload)
      
case 'UPDATE_QUANTITY':
  return state
    .map((item) =>
      item.id === action.payload.id
        ? { ...item, quantity: action.payload.quantity }
        : item
    )
    .filter((item) => item.quantity > 0)
    default:
      return state
  }
}

function getInitialCart() {
  try {
    const savedCart = localStorage.getItem('cart')
    return savedCart ? JSON.parse(savedCart) : []
  } catch (error) {
    console.error('Unable to load saved cart:', error)
    return []
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(
    cartReducer,
    [],
    getInitialCart
  )

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  )
}

