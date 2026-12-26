import ProductCard from "./ProductCard"

function ProductGrid({ products, onAddToCart, onViewDetails }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} onViewDetails={onViewDetails} />)}
    </div>
  )
}

export default ProductGrid
