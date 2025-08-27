// import React from 'react'

// function Discount() {
//   return (

    
//     <section className="pt-12 sm:pt-0">
//       <div className="container mx-auto">
//         <div className="flex flex-col lg:flex-row gap-6">
//           {/* Soldaki kart */}
//           <div className="relative lg:w-1/2" data-aos="fade-right">
//             <img
//               src="./public/images/Discount/discountImg.jpg"
//               alt="discount img"
//               className="w-full h-[480px] sm:h-[400px] object-cover"
//             />
//             <div className="absolute bottom-[7%] left-16 sm:bottom-[5%] flex flex-col items-center gap-4 text-center z-20">
//               <h2 className="text-white text-3xl lg:text-[36px] sm:text-[35px]">
//                 Shop the lastest skincare <br />release right now
//               </h2>
//               <button className="mt-5 px-10 py-3 border-none bg-transparent text-white hover:bg-white hover:text-black transition">
//                 Shop Now
//               </button>
//               <p className="text-white text-lg mt-12">
//                 10% off on all <br /> cleansers
//               </p>
//             </div>
//           </div>

//           {/* Sağdaki kart */}
//           <div className="relative lg:w-1/2" data-aos="fade-left">
//             <img
//               src="./public/images/Discount/discountimg2.jpg"
//               alt=""
//               className="w-full h-[480px] sm:h-[400px] object-cover"
//             />
//             <div className="absolute bottom-[7%] left-16 sm:bottom-[5%] flex flex-col items-center gap-4 text-center z-20">
//               <h2 className="text-white text-3xl lg:text-[36px] sm:text-[35px]">
//                 Get you skin to glow with <br /> our new collection
//               </h2>
//               <button className="mt-5 px-10 py-3 border-none bg-transparent text-white hover:bg-white hover:text-black transition">
//                 Shop Now
//               </button>
//               <p className="text-white text-lg mt-12">
//                 10% off on all <br /> cleansers
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

// export default Discount


import React from 'react'

function Discount() {
  return (
    <section className=" py-5 pt-12 sm:pt-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Soldaki kart */}
          <div className="relative lg:w-1/2" data-aos="fade-right">
            <img
              src="./public/images/Discount/discountImg.jpg"
              alt=""
              className="w-full h-[480px] sm:h-[450px] object-cover"
            />
            <div className="absolute bottom-[7%] left-16 sm:bottom-[5%] flex flex-col items-center gap-4 text-center z-20">
              <h2 className="text-white text-3xl lg:text-[36px] sm:text-[35px]">
                Shop the lastest skincare <br />release right now
              </h2>
              <button className="mt-5 px-10 py-3 border-none bg-transparent text-white hover:bg-white hover:text-black transition">
                Shop Now
              </button>
              <p className="text-white text-lg mt-12">
                10% off on all <br /> cleansers
              </p>
            </div>
          </div>

          {/* Sağdaki kart */}
          <div className="relative lg:w-1/2" data-aos="fade-left">
            <img
              src="./public/images/Discount/discountimg2.jpg"
              alt=""
              className="w-full h-[480px] sm:h-[450px] object-cover"
            />
            <div className="absolute bottom-[7%] left-16 sm:bottom-[5%] flex flex-col items-center gap-4 text-center z-20">
              <h2 className="text-white text-3xl lg:text-[36px] sm:text-[35px]">
                Get you skin to glow with <br /> our new collection
              </h2>
              <button className="mt-5 px-10 py-3 border-none bg-transparent text-white hover:bg-white hover:text-black transition">
                Shop Now
              </button>
              <p className="text-white text-lg mt-12">
                10% off on all <br /> cleansers
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Discount
