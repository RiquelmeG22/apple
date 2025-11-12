

function Hero() {

  return (
    <section className="relative h-screen overflow-hidden bg-black">
        <div className="absolute top-18 bottom-0 z-0">
            <img className="w-full  object-cover opacity-90"
              src="../../public/img/hero.jpg"
              alt="img-principal" />
          </div>
        <div>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"         stroke-width="1.5" stroke="currentColor" className="size-6 flex ailgn-center">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3" />
            </svg>
        </div>
    </section>
  )
}

export default Hero