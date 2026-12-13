import { useState, useEffect } from 'react'
import { getProducts } from '../api/products'
import OrderList from '../components/Menu/OrderList'
import MenuContents from '../components/Menu/MenuContents'

function Menu() {
  const [orders, setOrders] = useState([])
  const [products, setProducts] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await getProducts()
        setProducts(response)
      } catch (error) {
        setError(error.message || 'Failed to fetch products')
      }
    }

    fetchProducts()
  }, [])

  // Function to add a new order
  const addOrder = (order) => {
    setOrders((prevOrders) => [...prevOrders, order]) // Update orders state
  }
  // Function to remove an order by index
  const removeOrder = (indexToRemove) => {
    setOrders((prevOrders) =>
      prevOrders.filter((_, index) => index !== indexToRemove)
    )
  }

  return (
    <div className="h-screen flex-1 flex">
      <div className="flex-1">
        <div className="h-full overflow-y-auto scrollbar-hide">
          {/* Pass menuItems and addOrder function to MenuCards */}
          <MenuContents products={products} addOrder={addOrder} />
        </div>
      </div>
      <div className="w-[27%]">
        {/* Pass orders state and removeOrder function to TransactionList */}
        <OrderList orders={orders} removeOrder={removeOrder} />
      </div>
    </div>
  )
}

export default Menu
