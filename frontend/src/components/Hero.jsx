
// import React from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/navigation";

// const Hero = () => {
//   return (
//     <section id="hero">
//       <Swiper navigation={true} modules={[Navigation]} className="mySwiper">
//         {/* SLIDE 1 */}
//         <SwiperSlide className="relative h-[400px] sm:h-[500px] md:h-[600px]">
//           <img
//             src="https://w4s5h3f6.delivery.rocketcdn.me/amina/wp-content/uploads/2021/07/main-home-slide-1-scaled.jpg"
//             alt=""
//             className="w-full h-full object-cover"
//           />
//           <div
//             className="
//               absolute top-1/2 -translate-y-1/2 text-white 
//               left-3 sm:left-10 md:left-24
//             "
//           >
//             <p className="text-sm sm:text-lg md:text-2xl">New Collection</p>
//             <h1
//               className="
//                 text-lg sm:text-3xl md:text-5xl font-bold my-2 sm:my-4 md:my-6
//               "
//             >
//               Check out the <br /> new collection
//             </h1>
//             <button
//               className="
//                 bg-white text-black 
//                 px-3 py-2 sm:px-6 sm:py-3 md:px-10 md:py-4 
//                 mt-2 sm:mt-4 md:mt-6 
//                 text-xs sm:text-base md:text-lg
//               "
//             >
//               Shop Products
//             </button>
//           </div>
//         </SwiperSlide>

//         {/* SLIDE 2 */}
//         <SwiperSlide className="relative h-[400px] sm:h-[500px] md:h-[700px]">
//           <img
//             src="https://w4s5h3f6.delivery.rocketcdn.me/amina/wp-content/uploads/2021/07/main-home-slide-2-scaled.jpg"
//             alt=""
//             className="w-full h-full object-cover"
//           />
//           <div className="absolute top-1/2 -translate-y-1/2 text-white left-3 sm:left-10 md:left-24">
//             <p className="text-sm sm:text-lg md:text-2xl">Sharing is Caring</p>
//             <h1 className="text-lg sm:text-3xl md:text-5xl font-bold my-2 sm:my-4 md:my-6">
//               Camomile set <br /> for your skin
//             </h1>
//             <button className="bg-white text-black px-3 py-2 sm:px-6 sm:py-3 md:px-10 md:py-4 mt-2 sm:mt-4 md:mt-6 text-xs sm:text-base md:text-lg">
//               Shop Products
//             </button>
//           </div>
//         </SwiperSlide>

//         {/* SLIDE 3 */}
//         <SwiperSlide className="relative h-[400px] sm:h-[500px] md:h-[600px]">
//           <img
//             src="https://w4s5h3f6.delivery.rocketcdn.me/amina/wp-content/uploads/2021/07/main-home-slide-3-scaled.jpg"
//             alt=""
//             className="w-full h-full object-cover"
//           />
//           <div className="absolute top-1/2 -translate-y-1/2 text-white left-3 sm:left-10 md:left-24">
//             <p className="text-sm sm:text-lg md:text-2xl">
//               Hurry up! Spring Sale
//             </p>
//             <h1 className="text-lg sm:text-3xl md:text-5xl font-bold my-2 sm:my-4 md:my-6">
//               Choose what's best <br /> for you today!
//             </h1>
//             <button className="bg-white text-black px-3 py-2 sm:px-6 sm:py-3 md:px-10 md:py-4 mt-2 sm:mt-4 md:mt-6 text-xs sm:text-base md:text-lg">
//               Shop Products
//             </button>
//           </div>
//         </SwiperSlide>
//       </Swiper>
//     </section>
//   );
// };

// export default Hero;

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const Hero = () => {
  return (
    <section id="hero" className="w-full">
      <Swiper
        navigation={true}
        modules={[Navigation]}
        className="mySwiper w-full h-[80vh] sm:h-[90vh] md:h-[80vh]"
      >
        {/* SLIDE 1 */}
        <SwiperSlide className="relative w-full h-full">
          <img
            src="https://w4s5h3f6.delivery.rocketcdn.me/amina/wp-content/uploads/2021/07/main-home-slide-1-scaled.jpg"
            alt="Slide 1"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-1/2 -translate-y-1/2 text-white left-3 sm:left-10 md:left-24">
            <p className="text-sm sm:text-lg md:text-2xl">New Collection</p>
            <h1 className="text-lg sm:text-3xl md:text-5xl font-bold my-2 sm:my-4 md:my-6">
              Check out the <br /> new collection
            </h1>
            <button className="bg-white text-black px-3 py-2 sm:px-6 sm:py-3 md:px-10 md:py-4 mt-2 sm:mt-4 md:mt-6 text-xs sm:text-base md:text-lg">
              Shop Products
            </button>
          </div>
        </SwiperSlide>

        {/* SLIDE 2 */}
        <SwiperSlide className="relative w-full h-full">
          <img
            src="https://w4s5h3f6.delivery.rocketcdn.me/amina/wp-content/uploads/2021/07/main-home-slide-2-scaled.jpg"
            alt="Slide 2"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-1/2 -translate-y-1/2 text-white left-3 sm:left-10 md:left-24">
            <p className="text-sm sm:text-lg md:text-2xl">Sharing is Caring</p>
            <h1 className="text-lg sm:text-3xl md:text-5xl font-bold my-2 sm:my-4 md:my-6">
              Camomile set <br /> for your skin
            </h1>
            <button className="bg-white text-black px-3 py-2 sm:px-6 sm:py-3 md:px-10 md:py-4 mt-2 sm:mt-4 md:mt-6 text-xs sm:text-base md:text-lg">
              Shop Products
            </button>
          </div>
        </SwiperSlide>

        {/* SLIDE 3 */}
        <SwiperSlide className="relative w-full h-full">
          <img
            src="https://w4s5h3f6.delivery.rocketcdn.me/amina/wp-content/uploads/2021/07/main-home-slide-3-scaled.jpg"
            alt="Slide 3"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-1/2 -translate-y-1/2 text-white left-3 sm:left-10 md:left-24">
            <p className="text-sm sm:text-lg md:text-2xl">Hurry up! Spring Sale</p>
            <h1 className="text-lg sm:text-3xl md:text-5xl font-bold my-2 sm:my-4 md:my-6">
              Choose what's best <br /> for you today!
            </h1>
            <button className="bg-white text-black px-3 py-2 sm:px-6 sm:py-3 md:px-10 md:py-4 mt-2 sm:mt-4 md:mt-6 text-xs sm:text-base md:text-lg">
              Shop Products
            </button>
          </div>
        </SwiperSlide>
      </Swiper>
    </section>
  );
};

export default Hero;
