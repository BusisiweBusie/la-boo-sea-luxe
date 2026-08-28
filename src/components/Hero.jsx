function Hero() {
  return (
    <section
      id="home"
      className="luxury-gradient relative overflow-hidden text-white"
    >
      <div className="cheetah-pattern absolute right-0 top-0 h-full w-1/3 opacity-20" />

      <div className="relative mx-auto grid min-h-[680px] max-w-7xl items-center gap-10 px-6 py-20 lg:grid-cols-2 lg:px-8">

        <div>
          <p className="mb-5 text-sm uppercase tracking-[0.4em] text-[#d8c7c9]">
            South African Luxury
          </p>

          <h1 className="max-w-3xl text-5xl font-medium leading-tight sm:text-6xl lg:text-7xl">
            Petite.
            <br />
            <span className="silver-shine">
              Elegant.
            </span>
            <br />
            Unforgettable.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-[#eadbdd]">
            Discover curated petite bags and statement shoes designed
            for women who love sophisticated fashion with a little drama.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#shop"
              className="rounded-full bg-white px-7 py-3 font-semibold text-[#4b0d16] hover:bg-[#e8d7da]"
            >
              Shop Collection
            </a>

            <a
              href="#about"
              className="rounded-full border border-white/50 px-7 py-3 font-semibold hover:bg-white/10"
            >
              Discover La BoO-Sea
            </a>
          </div>
        </div>

        <div className="relative flex justify-center">
          <div className="absolute h-72 w-72 rotate-45 border border-white/20 sm:h-96 sm:w-96" />

          <div className="relative flex h-80 w-80 items-center justify-center rounded-full border border-white/20 bg-white/5 backdrop-blur sm:h-96 sm:w-96">
            <div className="text-center">
              <p className="text-xs uppercase tracking-[0.4em] text-[#d8c7c9]">
                La BoO-Sea
              </p>

              <h2 className="mt-3 text-4xl font-serif">
                LUXE
              </h2>

              <div className="mx-auto mt-5 h-4 w-4 rotate-45 border border-[#d7d7d7]" />

              <p className="mt-5 text-sm tracking-[0.25em] text-[#d8c7c9]">
                EST. 2026
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero