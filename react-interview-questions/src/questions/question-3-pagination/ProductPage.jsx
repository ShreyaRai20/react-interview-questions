// #chunk
function ProductPage({ products, page, totalPages, onPageChange }) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)
  const buttonStyle = 'size-10 rounded-lg disabled:opacity-40'

  return (
    <div className="space-y-6">
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {products.map((product) => (
          <li key={product.id} className="rounded-xl bg-white p-3 text-sm">
            <img src={product.thumbnail} alt="" className="mx-auto h-24" />
            {product.title}
          </li>
        ))}
      </ul>

      <nav aria-label="Pages" className="flex flex-wrap justify-center gap-1">
        <button
          aria-label="Previous page"
          className={buttonStyle}
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
        >
          ←
        </button>
        {pages.map((n) => (
          <button
            key={n}
            aria-current={n === page ? 'page' : undefined}
            className={`${buttonStyle} ${n === page ? 'bg-gray-800 text-white' : 'bg-white'}`}
            onClick={() => onPageChange(n)}
          >
            {n}
          </button>
        ))}
        <button
          aria-label="Next page"
          className={buttonStyle}
          disabled={page === totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          →
        </button>
      </nav>
    </div>
  )
}

export default ProductPage
