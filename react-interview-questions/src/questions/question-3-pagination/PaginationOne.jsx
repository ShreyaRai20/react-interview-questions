// #chunk
import { useEffect, useState } from 'react'
import ProductPage from './ProductPage'

const PAGE_SIZE = 10

function PaginationOne() {
  const [products, setProducts] = useState([])
  const [page, setPage] = useState(1)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=100')
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch(() => setError(true))
  }, []) // runs once

  // #chunk
  const start = (page - 1) * PAGE_SIZE
  const visibleProducts = products.slice(start, start + PAGE_SIZE)

  if (error) return <p>Could not load the products.</p>
  if (products.length === 0) return <p>Loading products...</p>

  return (
    <ProductPage
      products={visibleProducts}
      page={page}
      totalPages={Math.ceil(products.length / PAGE_SIZE)}
      onPageChange={setPage}
    />
  )
}

export default PaginationOne
