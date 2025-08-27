

import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

function LikedProducts() {
  return (
    <section className=" py-5 pt-20 sm:pt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sol hissə */}
          <div className="LikedProducts lg:w-1/3 flex flex-col items-start lg:items-start text-left">
            <h1 className="LikedProducts-left text-3xl sm:text-2xl font-bold mb-5 lg:mt-24">
              The Most <br className="sm:hidden"/> Liked Products
            </h1>
            <p className="text-gray-700 dark:text-gray-300 mb-8 opacity-70">
              Lorem ipsum dolor conse ctetur adipiscing <br className="sm:hidden"/> elit. Sed malesuada pharetra sem
            </p>
            <button className="bg-white text-black border border-gray-300 px-9 py-3 text-sm font-medium hover:bg-gray-100 transition flex items-center">
              Shop Now <i className="fa-solid fa-arrow-right ml-3"></i>
            </button>
          </div>

          {/* Slider hissə */}
          <div className="lg:w-2/3">
            <Swiper
              modules={[Autoplay, Pagination]}
              loop
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              breakpoints={{
                320: { slidesPerView: 1, spaceBetween: 15 },
                640: { slidesPerView: 2, spaceBetween: 20 },
                768: { slidesPerView: 2, spaceBetween: 25 },
                1024: { slidesPerView: 3, spaceBetween: 30 },
                1280: { slidesPerView: 3, spaceBetween: 35 }, // burada 4 əvəzinə 3-ü saxladıq
              }}
              className="w-full  LikedProducts-slider"
            >
              {[
                {
                  name: "Green Face Toner",
                  price: "$48.00",
                  img1: "https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/07/green-face-toner-image-1.jpg",
                  img2: "https://w4s5h3f6.delivery.rocketcdn.me/amina/wp-content/uploads/2021/07/green-face-toner-image-2.jpg"
                },
                {
                  name: "Jasmine Face Oil",
                  price: "$17.00",
                  img1: "https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/07/jasmine-face-oil-gallery-image-1.jpg",
                  img2: "https://w4s5h3f6.delivery.rocketcdn.me/amina/wp-content/uploads/2021/07/jasmine-face-oil-gallery-image-2.jpg"
                },
                {
                  name: "Sensitive Skin Cream",
                  price: "$20.00",
                  img1: "https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/07/sensitive-skin-cream-image-1.jpg",
                  img2: "https://w4s5h3f6.delivery.rocketcdn.me/amina/wp-content/uploads/2021/07/sensitive-skin-cream-image-2.jpg"
                },
                {
                  name: "Nude Shades Palette",
                  price: "$45.00",
                  img1: "https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/07/nude-shades-palette-image-1.jpg",
                  img2: "https://w4s5h3f6.delivery.rocketcdn.me/amina/wp-content/uploads/2021/07/nude-shades-palette-image-2.jpg"
                },
                {
                  name: "Application Brush",
                  price: "$26.00",
                  img1: "https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/07/Application-brush-image-1.jpg",
                  img2: "https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/07/Application-brush-image-2.jpg"
                },
                {
                  name: "Volume Mascara",
                  price: "$20.00",
                  img1: "https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/07/volume-mascara-image-1.jpg",
                  img2: "https://w4s5h3f6.delivery.rocketcdn.me/amina/wp-content/uploads/2021/07/volume-mascara-image-2.jpg"
                }
              ].map((product, idx) => (
                <SwiperSlide key={idx}>
                  <div className="relative group overflow-hidden rounded-lg w-[360px] sm:w-full">
                    <img
                      src={product.img1}
                      alt={product.name}
                      className="w-full h-[400px] object-cover transition-opacity duration-500"
                    />
                    <img
                      src={product.img2}
                      alt={product.name}
                      className="absolute top-0 left-0 w-full h-[400px] object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />
                    <div className="absolute bottom-3 left-1/2 w-[90%] -translate-x-1/2 bg-black text-white text-center py-2 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      ADD TO CART
                    </div>
                  </div>
                  <h5 className="mt-4 text-center text-lg font-medium">{product.name}</h5>
                  <p className="mt-2 text-center text-gray-700 dark:text-gray-300">{product.price}</p>
                </SwiperSlide>
              ))}

            </Swiper>
          </div>

        </div>
      </div>
    </section>
  )
}

export default LikedProducts
