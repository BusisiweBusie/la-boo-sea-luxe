function ProductCard({ product, onAddToCart }) {
  return (
    <article className="group overflow-hidden rounded-2xl bg-white luxury-shadow">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#eee5e1]">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />

        <span className="absolute left-4 top-4 bg-[#5c101b] px-3 py-1 text-xs font-semibold tracking-[0.2em] text-white">
          {product.badge}
        </span>
      </div>

      <div className="p-5">
        <p className="mb-1 text-xs uppercase tracking-[0.25em] text-[#8b6267]">
          {product.category}
        </p>

        <h3 className="text-xl text-[#351017]">
          {product.name}
        </h3>

        <p className="mt-2 text-sm leading-6 text-gray-600">
          {product.description}
        </p>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-lg font-semibold text-[#5c101b]">
            R{product.price.toLocaleString("en-ZA")}
          </span>

          <button
            onClick={() => onAddToCart(product)}
            className="rounded-full bg-[#351017] px-4 py-2 text-sm font-semibold text-white hover:bg-[#7b1e2b]"
          >
            Add to bag
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard