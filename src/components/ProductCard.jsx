function ProductCard({ product, onAddToCart, onViewDetails }) {
  return (
    <article className="group overflow-hidden rounded-2xl bg-white luxury-shadow">
      <button onClick={() => onViewDetails(product)} className="relative block aspect-[4/5] w-full overflow-hidden bg-[#eee5e1] text-left" aria-label={`View ${product.name} details`}>
        <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        <span className="absolute left-4 top-4 bg-[#5c101b] px-3 py-1 text-xs font-semibold tracking-[0.2em] text-white">{product.badge}</span>
      </button>
      <div className="p-5">
        <p className="mb-1 text-xs uppercase tracking-[0.25em] text-[#8b6267]">{product.category}</p>
        <h3 className="text-xl text-[#351017]">{product.name}</h3>
        <p className="mt-2 text-sm leading-6 text-gray-600">{product.description}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="text-lg font-semibold text-[#5c101b]">R{product.price.toLocaleString("en-ZA")}</span>
          <button onClick={() => onViewDetails(product)} className="rounded-full bg-[#351017] px-4 py-2 text-sm font-semibold text-white hover:bg-[#7b1e2b]">View details</button>
        </div>
        <button onClick={() => onAddToCart(product)} className="mt-3 w-full rounded-full border border-[#5c101b] px-4 py-2 text-sm font-semibold text-[#5c101b] hover:bg-[#f8f0ed]">Quick add</button>
      </div>
    </article>
  )
}

export default ProductCard
