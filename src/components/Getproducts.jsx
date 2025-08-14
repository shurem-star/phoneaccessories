import axios from 'axios'
import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Footer from './Footer'
import Carousel from './Carousel'

const Getproducts = () => {
  let navigate = useNavigate()

  const [loading, setLoading] = useState("")
  const [products, setProducts] = useState([])
  const [error, setError] = useState("")

  const [search, setSearch] = useState("")
  const [sortOrder, setSortOrder] = useState("asc")
  const [minPrice, setMinPrice] = useState("")
  const [maxPrice, setMaxPrice] = useState("")
  const [visibleCount, setVisibleCount] = useState(10) // 👈 Show 10 products initially

  // Fetch products
  const getproducts = async () => {
    setLoading("Please wait...")
    try {
      const response = await axios.get("https://reshum.pythonanywhere.com/api/getproducts")
      setLoading("")
      setProducts(response.data)
    } catch (error) {
      setLoading("")
      setError(error.message)
    }
  }

  useEffect(() => {
    getproducts()
  }, [])

  const imagepath = "https://reshum.pythonanywhere.com/static/images/"

  // Filter by search
  let filteredproducts = products.filter(item =>
    item.product_name.toLowerCase().includes(search.toLowerCase()) ||
    item.product_description.toLowerCase().includes(search.toLowerCase())
  )

  // Filter by price range
  filteredproducts = filteredproducts.filter(item => {
    const cost = item.product_cost
    const min = parseFloat(minPrice) || 0
    const max = parseFloat(maxPrice) || Infinity
    return cost >= min && cost <= max
  })

  // Sort by price
  filteredproducts = filteredproducts.sort((a, b) =>
    sortOrder === "asc"
      ? a.product_cost - b.product_cost
      : b.product_cost - a.product_cost
  )

  // Load more handler
  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 10)
  }

  return (
    <div className='row bg-dark'>
      <Carousel />

      {/* Filters Section */}
      <div className='row justify-content-start mt-3 mb-3 px-4'>

        {/* Search */}
        <div className='col-md-3 mb-2'>
          <input
            type="search"
            className='form-control'
            placeholder='Search products...'
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Sort Dropdown */}
        <div className='col-md-3 mb-2'>
          <select
            className="form-control"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="asc">Sort by Price: Low to High</option>
            <option value="desc">Sort by Price: High to Low</option>
          </select>
        </div>

        {/* Min Price */}
        <div className='col-md-2 mb-2'>
          <input
            type="number"
            className="form-control"
            placeholder="Min Price"
            onChange={(e) => setMinPrice(e.target.value)}
          />
        </div>

        {/* Max Price */}
        <div className='col-md-2 mb-2'>
          <input
            type="number"
            className="form-control"
            placeholder="Max Price"
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>
      </div>

      {/* Loading / Error */}
      {loading && <h3 className='text-warning'>{loading}</h3>}
      {error && <h3 className='text-danger'>{error}</h3>}

      {/* Product Cards */}
      {filteredproducts.slice(0, visibleCount).map(product => (
        <div key={product.id} className="col-md-3 card shadow m-5 bg-danger">
          <div className='card header'>
            <img src={imagepath + product.product_photo} alt="" className='w-100' height={'400'} />
          </div>
          <div className='card body'>
            <h3>{product.product_name}</h3>
            <p>{product.product_description}</p>
          </div>
          <div className='card footer'>
            <b className='text-success text-start'>Ksh {product.product_cost}</b><br />
            <input type="submit" className='btn btn-outline-primary w-100' value='Add to cart' /><br />
            <button
              className='btn btn-dark'
              onClick={() => navigate('/makepayment', { state: { product } })}
            >
              Purchase now
            </button>
          </div>
        </div>
      ))}

      {/* Load More Button */}
      {visibleCount < filteredproducts.length && (
        <div className="text-center mb-5">
          <button className="btn btn-outline-light" onClick={handleLoadMore}>
            Load More Products
          </button>
        </div>
      )}

      <Footer />
    </div>
  )
}

export default Getproducts
