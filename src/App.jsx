import { useMemo, useState } from "react"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import ProductGrid from "./components/ProductGrid"
import { products } from "./data/products"

const money = (amount) => `R${amount.toLocaleString("en-ZA")}`

function App() {
  const [category, setCategory] = useState("All")
  const [search, setSearch] = useState("")
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [selectedSize, setSelectedSize] = useState("")
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [customer, setCustomer] = useState({ name: "", email: "", phone: "", address: "", city: "", notes: "" })

  const filteredProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = category === "All" || product.category === category
    const term = search.trim().toLowerCase()
    const matchesSearch = !term || `${product.name} ${product.description} ${product.category}`.toLowerCase().includes(term)
    return matchesCategory && matchesSearch
  }), [category, search])

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0)

  const addToCart = (product, size = product.sizes?.[0] || "One size") => {
    setCart((items) => {
      const existing = items.find((item) => item.id === product.id && item.size === size)
      if (existing) return items.map((item) => item.id === product.id && item.size === size ? { ...item, quantity: item.quantity + 1 } : item)
      return [...items, { ...product, size, quantity: 1 }]
    })
    setSelectedProduct(null)
    setCartOpen(true)
  }

  const changeQuantity = (id, size, amount) => setCart((items) => items.map((item) => item.id === id && item.size === size ? { ...item, quantity: item.quantity + amount } : item).filter((item) => item.quantity > 0))
  const removeFromCart = (id, size) => setCart((items) => items.filter((item) => !(item.id === id && item.size === size)))

  const openProduct = (product) => {
    setSelectedProduct(product)
    setSelectedSize(product.sizes?.[0] || "One size")
  }

  const submitOrder = (event) => {
    event.preventDefault()
    setOrderPlaced(true)
  }

  return (
    <div className="min-h-screen bg-[#f8f3f0] text-[#241313]">
      <Navbar cartCount={cartCount} onCartClick={() => setCartOpen(true)} />
      <Hero />

      <main>
        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="mb-12 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-[#8b6267]">Curated for you</p>
            <h2 className="mt-3 text-4xl text-[#4b0d16]">Shop by Category</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <button onClick={() => { setCategory("Bags"); document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }) }} className="group relative min-h-72 overflow-hidden rounded-3xl bg-[#4b0d16] p-8 text-left text-white">
              <div className="cheetah-pattern absolute inset-0 opacity-20" />
              <div className="relative">
                <p className="text-sm uppercase tracking-[0.3em] text-[#d8c7c9]">Collection 01</p>
                <h3 className="mt-3 text-4xl">Petite Bags</h3>
                <p className="mt-3 max-w-sm text-[#eadbdd]">Small silhouettes. Big personality.</p>
                <span className="mt-8 inline-block border-b border-white pb-1">Explore Bags →</span>
              </div>
            </button>
            <button onClick={() => { setCategory("Shoes"); document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }) }} className="group relative min-h-72 overflow-hidden rounded-3xl bg-[#211113] p-8 text-left text-white">
              <div className="absolute -right-10 -top-10 h-52 w-52 rotate-45 border border-white/10" />
              <div className="relative">
                <p className="text-sm uppercase tracking-[0.3em] text-[#d8c7c9]">Collection 02</p>
                <h3 className="mt-3 text-4xl">Statement Shoes</h3>
                <p className="mt-3 max-w-sm text-[#eadbdd]">Elevated footwear for unforgettable moments.</p>
                <span className="mt-8 inline-block border-b border-white pb-1">Explore Shoes →</span>
              </div>
            </button>
          </div>
        </section>

        <section id="shop" className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-[#8b6267]">The Collection</p>
              <h2 className="mt-2 text-4xl text-[#4b0d16]">Featured Pieces</h2>
            </div>
            <div className="flex flex-col gap-3 sm:items-end">
              <label className="sr-only" htmlFor="product-search">Search products</label>
              <input id="product-search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search bags and shoes..." className="w-full rounded-full border border-[#d8c9c4] bg-white px-5 py-3 text-sm outline-none focus:border-[#6d1725] sm:w-72" />
              <div className="flex flex-wrap gap-2">
                {["All", "Bags", "Shoes"].map((item) => (
                  <button key={item} onClick={() => setCategory(item)} aria-pressed={category === item} className={`rounded-full px-5 py-2 text-sm ${category === item ? "bg-[#4b0d16] text-white" : "bg-white text-[#4b0d16] ring-1 ring-[#d8c9c4]"}`}>{item}</button>
                ))}
              </div>
            </div>
          </div>
          {filteredProducts.length ? <ProductGrid products={filteredProducts} onAddToCart={addToCart} onViewDetails={openProduct} /> : <p className="rounded-2xl bg-white p-10 text-center text-[#76565b]">No products match that search. Try another name or category.</p>}
        </section>

        <section id="about" className="luxury-gradient px-6 py-24 text-white">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mx-auto mb-8 h-5 w-5 rotate-45 border border-white" />
            <p className="text-sm uppercase tracking-[0.4em] text-[#d8c7c9]">The La BoO-Sea Philosophy</p>
            <h2 className="mt-5 text-4xl sm:text-5xl">Luxury should feel personal.</h2>
            <p className="mx-auto mt-7 max-w-2xl leading-8 text-[#eadbdd]">La BoO-Sea Luxe is a fashion concept celebrating petite bags, statement shoes and considered details. Our vision is to make everyday style feel confident, elegant and individual. We are building a curated shopping experience, with new pieces and collections to come.</p>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-5xl px-6 py-20 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-[#8b6267]">We would love to hear from you</p>
          <h2 className="mt-3 text-4xl text-[#4b0d16]">Contact La BoO-Sea Luxe</h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-[#76565b]">Questions about a piece, sizing or an order? Get in touch with our team. Add your official business email and WhatsApp number before publishing this contact section.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href="mailto:YOUR-EMAIL@example.com?subject=La%20BoO-Sea%20Luxe%20Enquiry" className="rounded-full bg-[#4b0d16] px-7 py-3 text-sm font-semibold text-white hover:bg-[#7b1e2b]">Email enquiries</a>
            <a href="#shop" className="rounded-full border border-[#4b0d16] px-7 py-3 text-sm font-semibold text-[#4b0d16] hover:bg-white">Browse collection</a>
          </div>
        </section>
      </main>

      <footer className="bg-[#170709] px-6 py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div><h2 className="text-xl tracking-[0.2em]">LA BOO-SEA</h2><p className="mt-2 text-sm text-[#bcaeb0]">Petite fashion. Elevated living.</p></div>
          <div className="flex flex-wrap gap-5 text-sm text-[#d8c7c9]"><a href="#shop" className="hover:text-white">Shop</a><a href="#about" className="hover:text-white">Our story</a><a href="#contact" className="hover:text-white">Contact</a><a href="#policies" onClick={(event) => { event.preventDefault(); window.alert("Add your delivery, returns and privacy policy before accepting live orders.") }} className="hover:text-white">Store policies</a></div>
          <p className="text-sm text-[#bcaeb0]">© {new Date().getFullYear()} La BoO-Sea Luxe. Concept store.</p>
        </div>
      </footer>

      {cartOpen && <div className="fixed inset-0 z-[70] flex justify-end bg-black/50" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false) }}>
        <aside className="h-full w-full max-w-lg overflow-y-auto bg-[#fffaf8] p-6 shadow-2xl sm:p-8" aria-label="Shopping cart">
          <div className="flex items-center justify-between border-b border-[#e6d9d5] pb-5"><div><p className="text-xs uppercase tracking-[0.3em] text-[#8b6267]">Your selection</p><h2 className="mt-1 text-3xl text-[#4b0d16]">Shopping Bag ({cartCount})</h2></div><button onClick={() => setCartOpen(false)} aria-label="Close cart" className="rounded-full border border-[#d8c9c4] px-3 py-2">✕</button></div>
          {!cart.length ? <div className="py-16 text-center"><p className="text-lg text-[#4b0d16]">Your bag is waiting for something beautiful.</p><button onClick={() => setCartOpen(false)} className="mt-5 rounded-full bg-[#4b0d16] px-6 py-3 text-sm text-white">Continue shopping</button></div> : <>
            <div className="divide-y divide-[#eadfdb]">{cart.map((item) => <div key={`${item.id}-${item.size}`} className="flex gap-4 py-5"><img src={item.image} alt={item.name} className="h-28 w-24 rounded-xl object-cover" /><div className="min-w-0 flex-1"><h3 className="font-semibold text-[#351017]">{item.name}</h3><p className="mt-1 text-sm text-[#8b6267]">Size: {item.size}</p><p className="mt-2 font-semibold text-[#5c101b]">{money(item.price)}</p><div className="mt-3 flex items-center gap-3"><button onClick={() => changeQuantity(item.id, item.size, -1)} className="h-8 w-8 rounded-full border border-[#d8c9c4]" aria-label="Decrease quantity">−</button><span>{item.quantity}</span><button onClick={() => changeQuantity(item.id, item.size, 1)} className="h-8 w-8 rounded-full border border-[#d8c9c4]" aria-label="Increase quantity">+</button><button onClick={() => removeFromCart(item.id, item.size)} className="ml-auto text-xs underline text-[#8b6267]">Remove</button></div></div></div>)}</div>
            <div className="border-t border-[#e6d9d5] pt-5"><div className="flex justify-between text-lg font-semibold text-[#4b0d16]"><span>Subtotal</span><span>{money(subtotal)}</span></div><p className="mt-2 text-xs leading-5 text-[#8b6267]">Delivery costs and final availability will be confirmed before payment.</p><button onClick={() => { setCartOpen(false); setCheckoutOpen(true); setOrderPlaced(false) }} className="mt-6 w-full rounded-full bg-[#4b0d16] px-6 py-4 font-semibold text-white hover:bg-[#7b1e2b]">Continue to checkout</button></div>
          </>}
        </aside>
      </div>}

      {selectedProduct && <div className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-black/60 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProduct(null) }}>
        <div className="grid w-full max-w-3xl overflow-hidden rounded-3xl bg-[#fffaf8] md:grid-cols-2"><img src={selectedProduct.image} alt={selectedProduct.name} className="h-72 w-full object-cover md:h-full" /><div className="p-7 sm:p-9"><button onClick={() => setSelectedProduct(null)} className="float-right rounded-full border border-[#d8c9c4] px-3 py-1" aria-label="Close details">✕</button><p className="text-xs uppercase tracking-[0.3em] text-[#8b6267]">{selectedProduct.category}</p><h2 className="mt-3 text-3xl text-[#4b0d16]">{selectedProduct.name}</h2><p className="mt-4 leading-7 text-[#76565b]">{selectedProduct.description}</p><p className="mt-5 text-2xl font-semibold text-[#5c101b]">{money(selectedProduct.price)}</p><label className="mt-7 block text-sm font-semibold text-[#4b0d16]" htmlFor="product-size">Choose size</label><select id="product-size" value={selectedSize} onChange={(event) => setSelectedSize(event.target.value)} className="mt-2 w-full rounded-xl border border-[#d8c9c4] bg-white p-3">{(selectedProduct.sizes || ["One size"]).map((size) => <option key={size} value={size}>{size}</option>)}</select><button onClick={() => addToCart(selectedProduct, selectedSize)} className="mt-6 w-full rounded-full bg-[#4b0d16] px-6 py-4 font-semibold text-white hover:bg-[#7b1e2b]">Add to shopping bag</button><p className="mt-3 text-xs text-[#8b6267]">Please confirm stock and sizing before placing a live order.</p></div></div>
      </div>}

      {checkoutOpen && <div className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-black/60 p-4"><div className="my-6 w-full max-w-2xl rounded-3xl bg-[#fffaf8] p-6 sm:p-9">
        <div className="flex items-center justify-between"><div><p className="text-xs uppercase tracking-[0.3em] text-[#8b6267]">Almost yours</p><h2 className="mt-1 text-3xl text-[#4b0d16]">{orderPlaced ? "Order details captured" : "Checkout"}</h2></div><button onClick={() => setCheckoutOpen(false)} className="rounded-full border border-[#d8c9c4] px-3 py-2" aria-label="Close checkout">✕</button></div>
        {orderPlaced ? <div className="mt-7"><p className="leading-7 text-[#76565b]">This is a demonstration checkout. Your details have not been sent to a store, no order has been transmitted, and no payment has been taken. Connect a secure payment provider and an order backend before accepting real orders.</p><div className="mt-5 rounded-2xl bg-[#f4ebe7] p-5"><p className="font-semibold text-[#4b0d16]">Order summary</p>{cart.map((item) => <p key={`${item.id}-${item.size}`} className="mt-2 flex justify-between gap-3 text-sm"><span>{item.name} · {item.size} × {item.quantity}</span><span>{money(item.price * item.quantity)}</span></p>)}<p className="mt-4 flex justify-between border-t border-[#ddcbc5] pt-3 font-semibold"><span>Subtotal</span><span>{money(subtotal)}</span></p></div><button onClick={() => { setCheckoutOpen(false); setCart([]); setOrderPlaced(false) }} className="mt-6 w-full rounded-full bg-[#4b0d16] px-6 py-3 text-white">Close demo checkout</button></div> : <form onSubmit={submitOrder} className="mt-6 space-y-4"><div className="grid gap-4 sm:grid-cols-2"><label className="text-sm text-[#4b0d16]">Full name<input required value={customer.name} onChange={(e) => setCustomer({ ...customer, name: e.target.value })} className="mt-2 w-full rounded-xl border border-[#d8c9c4] bg-white p-3" /></label><label className="text-sm text-[#4b0d16]">Email address<input required type="email" value={customer.email} onChange={(e) => setCustomer({ ...customer, email: e.target.value })} className="mt-2 w-full rounded-xl border border-[#d8c9c4] bg-white p-3" /></label><label className="text-sm text-[#4b0d16]">Phone number<input required type="tel" value={customer.phone} onChange={(e) => setCustomer({ ...customer, phone: e.target.value })} className="mt-2 w-full rounded-xl border border-[#d8c9c4] bg-white p-3" /></label><label className="text-sm text-[#4b0d16]">City / town<input required value={customer.city} onChange={(e) => setCustomer({ ...customer, city: e.target.value })} className="mt-2 w-full rounded-xl border border-[#d8c9c4] bg-white p-3" /></label></div><label className="block text-sm text-[#4b0d16]">Delivery address<input required value={customer.address} onChange={(e) => setCustomer({ ...customer, address: e.target.value })} className="mt-2 w-full rounded-xl border border-[#d8c9c4] bg-white p-3" /></label><label className="block text-sm text-[#4b0d16]">Order notes (optional)<textarea rows="2" value={customer.notes} onChange={(e) => setCustomer({ ...customer, notes: e.target.value })} className="mt-2 w-full rounded-xl border border-[#d8c9c4] bg-white p-3" /></label><div className="rounded-2xl bg-[#f4ebe7] p-4"><div className="flex justify-between font-semibold text-[#4b0d16]"><span>Order subtotal</span><span>{money(subtotal)}</span></div><p className="mt-2 text-xs text-[#8b6267]">Shipping is not yet calculated. This demo does not process card payments.</p></div><button type="submit" className="w-full rounded-full bg-[#4b0d16] px-6 py-4 font-semibold text-white hover:bg-[#7b1e2b]">Review demo order</button><button type="button" onClick={() => { setCheckoutOpen(false); setCartOpen(true) }} className="w-full py-2 text-sm text-[#76565b] underline">Return to shopping bag</button></form>}
      </div></div>}
    </div>
  )
}

export default App
