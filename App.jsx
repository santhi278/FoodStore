import { useEffect, useState } from 'react'
import './App.css'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { FaShoppingCart } from 'react-icons/fa'

function App() {
  const [recipe, setRecipe] = useState([])
  const [cart, setCart] = useState([])
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch data
  async function fetchData() {
    try {
      const result = await fetch('https://dummyjson.com/recipes')
      const response = await result.json()
      setRecipe(response.recipes)
    } catch (error) {
      setError('Failed to fetch recipes')
      toast.error('Failed to fetch recipes')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  // Add item to cart
  function addToCart(product) {
    const exists = cart.find(item => item.id === product.id)
    if (exists) {
      toast.error(`${product.name} is already in the cart`)
    } else {
      setCart([...cart, product])
      toast.success(`${product.name} added to cart`)
    }
  }

  // Remove item from cart
  function removeFromCart(id) {
    setCart(cart.filter(item => item.id !== id))
    toast.info('Item removed from cart')
  }

  return (
    <div className="app-container">
    
   
      
      <ToastContainer autoClose={2000} />

      <div className="header">
         <h1 className="title">🍽 Food Store</h1>

        <button className="cart-button" onClick={() => setShow(!show)}>
           🛒 Cart Items:  Cart ({cart.length})
        </button>
         
      </div>

      {loading ? (
        <p className="info-text">Loading recipes...</p>
      ) : error ? (
        <p className="error-text">{error}</p>
      ) : !show ? (
        <div className="recipe-grid">
          {recipe.map(item => (
            <div key={item.id} className="recipe-card">
              <h3>{item.name}</h3>
              <img className="recipe-img" src={item.image} alt={item.name} />
              <p><strong>Ingredients:</strong> {item.ingredients.join(', ')}</p>
              <button className="btn" onClick={() => addToCart(item)}>Add to Cart</button>
            </div>
          ))}
        </div>
      ) : (
        <div className="cart-view">
          <h2>Your Cart</h2>
          {cart.length === 0 ? (
            <p className="info-text">Your cart is empty.</p>
          ) : (
            cart.map(item => (
              <div key={item.id} className="cart-item">
                <h3>{item.name}</h3>
                <img className="cart-img" src={item.image} alt={item.name} />
                <button className="btn remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            ))
          )}
          <button className="btn close-btn" onClick={() => setShow(false)}>Back to Recipes</button>
        </div>
      )}
    </div>
  )
}

export default App
