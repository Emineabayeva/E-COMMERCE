// import React, { useEffect } from "react";
// import AOS from "aos";
// import "aos/dist/aos.css";

// const PropsStore = () => {
//   useEffect(() => {
//     AOS.init({ duration: 1000, once: true });
//   }, []);

//   const images = [
//     { src: "https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/06/footer-gallery-image-1.png", animation: "zoom-in-down" },
//     { src: "https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/06/footer-gallery-image-2.jpg", animation: "zoom-in" },
//     { src: "https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/06/footer-gallery-image-3.jpg", animation: "zoom-in-down" },
//     { src: "https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/06/footer-gallery-image-4.jpg", animation: "zoom-in" },
//     { src: "https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/06/footer-gallery-image-5.jpg", animation: "zoom-in-down" },
//   ];

//   return (
//     <section className="aminastore py-12 bg-[#f3f2ee]">
//       <div className="container mx-auto px-4">
//         <h3 className="text-center text-2xl md:text-3xl font-semibold mb-16">
//           Follow <a href="#" className="text-black">aminastore</a>
//         </h3>

//         <div className="flex flex-wrap justify-center gap-4">
//           {images.map((img, idx) => (
//             <div
//               key={idx}
//               data-aos={img.animation}
//               className={`
//                 flex-1 max-w-[20%]
//                 ${idx > 0 && "hidden md:block"}
//                 ${idx > 1 && "hidden lg:block"}
//               `}
//             >
//               <img src={img.src} alt={`aminastore-${idx}`} className="w-full h-auto block" />
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default PropsStore;




import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const PropsStore = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const images = [
    { src: "https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/06/footer-gallery-image-1.png", animation: "zoom-in-down" },
    { src: "https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/06/footer-gallery-image-2.jpg", animation: "zoom-in" },
    { src: "https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/06/footer-gallery-image-3.jpg", animation: "zoom-in-down" },
    { src: "https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/06/footer-gallery-image-4.jpg", animation: "zoom-in" },
    { src: "https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/06/footer-gallery-image-5.jpg", animation: "zoom-in-down" },
  ];

  return (
    <section className="aminastore py-12 bg-[#f3f2ee]">
      <div className="container mx-auto px-4">
        <h3 className="text-center text-2xl md:text-3xl font-semibold mb-16">
          Follow <a href="#" className="text-black">aminastore</a>
        </h3>

        <div className="flex flex-wrap justify-center gap-4">
          {images.map((img, idx) => {
            // Tailwind sinifləri ilə responsive görünüş
            let classNames = "w-full h-auto"; // Həmişə block, width full
            if (idx === 0) classNames += " block";               // Mobil və yuxarı üçün görünən 1-ci şəkil
            if (idx === 1) classNames += " hidden md:block";     // Tablet üçün 2-ci şəkil
            if (idx > 1) classNames += " hidden lg:block";      // 3-5-ci şəkillər yalnız desktop

            return (
              <div
                key={idx}
                data-aos={img.animation}
                className={`flex-1 md:max-w-[48%] lg:max-w-[19%] ${classNames}`}
              >
                <img
                  src={img.src}
                  alt={`aminastore-${idx}`}
                  className="w-full h-auto object-cover rounded"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PropsStore;
