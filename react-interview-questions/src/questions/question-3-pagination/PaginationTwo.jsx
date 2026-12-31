// #chunk
import { useEffect, useState } from 'react'
import ProductPage from './ProductPage'

const PAGE_SIZE = 10

function PaginationTwo() {
  const [products, setProducts] = useState([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [error, setError] = useState(false)

  // #chunk
  useEffect(() => {
    let ignore = false
    const skip = (page - 1) * PAGE_SIZE

    fetch(`https://dummyjson.com/products?limit=${PAGE_SIZE}&skip=${skip}`)
      .then((res) => res.json())
      .then((data) => {
        if (ignore) return
        setProducts(data.products)
        setTotal(data.total)
        setError(false)
      })
      .catch(() => {
        if (!ignore) setError(true)
      })

    return () => {
      ignore = true
    }
  }, [page]) // runs again for every page

  // #chunk
  if (error) return <p>Could not load the products.</p>
  if (products.length === 0) return <p>Loading products...</p>

  return (
    <ProductPage
      products={products}
      page={page}
      totalPages={Math.ceil(total / PAGE_SIZE)}
      onPageChange={setPage}
    />
  )
}

export default PaginationTwo
