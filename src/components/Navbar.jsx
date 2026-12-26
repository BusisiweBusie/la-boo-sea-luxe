import { useState } from "react"

function Navbar({ cartCount, onCartClick }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [["Home", "#home"], ["Shop", "#shop"], ["Bags", "#shop"], ["Shoes", "#shop"], ["About", "#about"], ["Contact", "#contact"]]

  return (
    <nav className="sticky top-0 z-50 border-b border-[#d8c9c4] bg-[#fffaf8]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#home" className="text-xl font-semibold tracking-[0.18em] text-[#4b0d16]">LA BOO-SEA</a>
        <div className="hidden items-center gap-7 text-xs uppercase tracking-[0.15em] md:flex">
          {links.map(([label, href]) => <a key={label} href={href} className="hover:text-[#8b1e2d]">{label}</a>)}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={onCartClick} className="relative rounded-full bg-[#4b0d16] px-4 py-2 text-sm text-white hover:bg-[#7b1e2b]">Bag <span className="ml-2 rounded-full bg-white px-2 py-0.5 text-xs text-[#4b0d16]">{cartCount}</span></button>
          <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation menu" aria-expanded={menuOpen} className="rounded-full border border-[#d8c9c4] px-3 py-2 text-sm text-[#4b0d16] md:hidden">{menuOpen ? "Close" : "Menu"}</button>
        </div>
      </div>
      {menuOpen && <div className="grid grid-cols-2 gap-1 border-t border-[#eadfdb] bg-[#fffaf8] px-5 py-3 md:hidden">{links.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-3 text-sm uppercase tracking-wider text-[#4b0d16] hover:bg-[#f4ebe7]">{label}</a>)}</div>}
    </nav>
  )
}

export default Navbar
