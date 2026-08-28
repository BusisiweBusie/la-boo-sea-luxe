import { useMemo, useState } from "react"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import ProductGrid from "./components/ProductGrid"
import { products } from "./data/products"

function App() {
  const [category, setCategory] = useState("All")
  const [cart, setCart] = useState([])

  const filteredProducts = useMemo(() => {
    if (category === "All") {
      return products
    }

    return products.filter(
      (product) => product.category === category
    )
  }, [category])

  const addToCart = (product) => {
    setCart((currentCart) => [...currentCart, product])
  }

  return (
    <div className="min-h-screen bg-[#f8f3f0] text-[#241313]">

      <Navbar cartCount={cart.length} />

      <Hero />

      <main>

        {/* Categories */}
        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="mb-12 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-[#8b6267]">
              Curated for you
            </p>

            <h2 className="mt-3 text-4xl text-[#4b0d16]">
              Shop by Category
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            <button
              onClick={() => setCategory("Bags")}
              className="group relative min-h-72 overflow-hidden rounded-3xl bg-[#4b0d16] p-8 text-left text-white"
            >
              <div className="cheetah-pattern absolute inset-0 opacity-20" />

              <div className="relative">
                <p className="text-sm uppercase tracking-[0.3em] text-[#d8c7c9]">
                  Collection 01
                </p>

                <h3 className="mt-3 text-4xl">
                  Petite Bags
                </h3>

                <p className="mt-3 max-w-sm text-[#eadbdd]">
                  Small silhouettes. Big personality.
                </p>

                <span className="mt-8 inline-block border-b border-white pb-1">
                  Explore Bags →
                </span>
              </div>
            </button>

            <button
              onClick={() => setCategory("Shoes")}
              className="group relative min-h-72 overflow-hidden rounded-3xl bg-[#211113] p-8 text-left text-white"
            >
              <div className="absolute -right-10 -top-10 h-52 w-52 rotate-45 border border-white/10" />

              <div className="relative">
                <p className="text-sm uppercase tracking-[0.3em] text-[#d8c7c9]">
                  Collection 02
                </p>

                <h3 className="mt-3 text-4xl">
                  Statement Shoes
                </h3>

                <p className="mt-3 max-w-sm text-[#eadbdd]">
                  Elevated footwear for unforgettable moments.
                </p>

                <span className="mt-8 inline-block border-b border-white pb-1">
                  Explore Shoes →
                </span>
              </div>
            </button>

          </div>
        </section>

        {/* Products */}
        <section
          id="shop"
          className="mx-auto max-w-7xl px-6 pb-24 lg:px-8"
        >
          <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">

            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-[#8b6267]">
                The Collection
              </p>

              <h2 className="mt-2 text-4xl text-[#4b0d16]">
                Featured Pieces
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">

              {["All", "Bags", "Shoes"].map((item) => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`rounded-full px-5 py-2 text-sm ${
                    category === item
                      ? "bg-[#4b0d16] text-white"
                      : "bg-white text-[#4b0d16] ring-1 ring-[#d8c9c4]"
                  }`}
                >
                  {item}
                </button>
              ))}

            </div>
          </div>

          <ProductGrid
            products={filteredProducts}
            onAddToCart={addToCart}
          />
        </section>

        {/* About */}
        <section
          id="about"
          className="luxury-gradient px-6 py-24 text-white"
        >
          <div className="mx-auto max-w-4xl text-center">

            <div className="mx-auto mb-8 h-5 w-5 rotate-45 border border-white" />

            <p className="text-sm uppercase tracking-[0.4em] text-[#d8c7c9]">
              The La BoO-Sea Philosophy
            </p>

            <h2 className="mt-5 text-4xl sm:text-5xl">
              Luxury should feel personal.
            </h2>

            <p className="mx-auto mt-7 max-w-2xl leading-8 text-[#eadbdd]">
              La BoO-Sea Luxe is a concept e-commerce experience
              celebrating petite fashion, feminine details and
              statement pieces. Every piece is imagined to bring
              confidence, elegance and a touch of glamour.
            </p>

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-[#170709] px-6 py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">

          <div>
            <h2 className="text-xl tracking-[0.2em]">
              LA BOO-SEA
            </h2>

            <p className="mt-2 text-sm text-[#bcaeb0]">
              Petite fashion. Elevated living.
            </p>
          </div>

          <p className="text-sm text-[#bcaeb0]">
            © 2026 La BoO-Sea Luxe. Demo e-commerce project.
          </p>

        </div>
      </footer>

    </div>
  )
}

export default App