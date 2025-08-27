import React from 'react'

const Redefining = () => {
  return (
    <section
      className="redefining relative w-full h-[470px] md:h-[470px] sm:h-[430px] bg-cover bg-center"
      style={{
        backgroundImage: "url('https://w4s5h3f6.delivery.rocketcdn.me/amina/wp-content/uploads/2021/07/about-page-hero-scaled.jpg')"
      }}
    >
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center text-white px-4">
        <h1 className="text-3xl md:text-5xl font-bold leading-snug">
          “Redefining the love essentials industry
          <span className="block md:inline md:ml-8"> for modern consumers”</span>
        </h1>
      </div>

      <div className="absolute top-[90%] left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <a
          href="#about-text"
          className="text-white text-lg md:text-lg font-medium px-6 py-3 border border-white rounded hover:bg-white hover:text-black transition-colors duration-300"
        >
          Scroll Down
        </a>
      </div>
    </section>
  )
}

export default Redefining
