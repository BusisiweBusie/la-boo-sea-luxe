function Navbar({ cartCount }) {
  return (
    <nav className="sticky top-0 z-50 border-b border-[#d8c9c4] bg-[#fffaf8]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

        <a
          href="#home"
          className="text-xl font-semibold tracking-[0.18em] text-[#4b0d16]"
        >
          LA BOO-SEA
        </a>

        <div className="hidden items-center gap-8 text-sm uppercase tracking-[0.15em] md:flex">
          <a href="#home" className="hover:text-[#8b1e2d]">
            Home
          </a>

          <a href="#shop" className="hover:text-[#8b1e2d]">
            Shop
          </a>

          <a href="#bags" className="hover:text-[#8b1e2d]">
            Bags
          </a>

          <a href="#shoes" className="hover:text-[#8b1e2d]">
            Shoes
          </a>

          <a href="#about" className="hover:text-[#8b1e2d]">
            About
          </a>
        </div>

        <button className="relative rounded-full bg-[#4b0d16] px-4 py-2 text-sm text-white">
          Bag
          <span className="ml-2 rounded-full bg-white px-2 py-0.5 text-xs text-[#4b0d16]">
            {cartCount}
          </span>
        </button>

      </div>
    </nav>
  )
}

export default Navbar