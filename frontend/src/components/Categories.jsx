// import React from 'react'

// function Categories() {
//   return (
//     <section className="py-5">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <h2 className="text-3xl font-bold mb-12 text-center">Shop Our Categories</h2>
//         <div className="flex flex-col lg:flex-row gap-6">
          
//           {/* Categories Start */}
//           <div className="lg:w-1/2">
//             <div className="relative group overflow-hidden rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 categories-start">
//               <img 
//                 src="https://w4s5h3f6.delivery.rocketcdn.me/amina/wp-content/uploads/2021/07/main-hoem-shop-cat-1.jpg" 
//                 alt="" 
//                 className="w-full h-[400px] object-cover"
//               />
//               <div className="absolute bottom-4 left-4 ">
//                 <h6 className="text-lg font-medium mb-2 flex items-center">
//                   Shop Cleansers <i className="fa-solid fa-arrow-right ml-2"></i>
//                 </h6>
//                 <p className="text-gray-700 dark:text-gray-300 opacity-70">
//                   Cleansers for all skin types
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Categories Center */}
//           <div className="lg:w-1/4 md:w-1/2 categories-center ">
//             <div className="relative group overflow-hidden rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
//               <img 
//                 src="https://w4s5h3f6.delivery.rocketcdn.me/amina/wp-content/uploads/2021/07/main-hoem-shop-cat-2.jpg" 
//                 alt="" 
//                 className="w-full h-[400px] object-cover"
//               />
//               <div className="absolute bottom-4 left-4">
//                 <h6 className="text-lg font-medium mb-2 flex items-center">
//                   Sunscreens <i className="fa-solid fa-arrow-right ml-2"></i>
//                 </h6>
//                 <p className="text-gray-700 dark:text-gray-300 opacity-70">
//                   Cleansers for all skin types
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Categories End */}
//           <div className="lg:w-1/4 md:w-1/2 categories-end">
//             <div className="relative group overflow-hidden rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
//               <img 
//                 src="https://w4s5h3f6.delivery.rocketcdn.me/amina/wp-content/uploads/2021/07/main-hoem-shop-cat-3.jpg" 
//                 alt="" 
//                 className="w-full h-[400px] object-cover"
//               />
//               <div className="absolute bottom-4 left-4">
//                 <h6 className="text-lg font-medium mb-2 flex items-center">
//                   Face Oils <i className="fa-solid fa-arrow-right ml-2"></i>
//                 </h6>
//                 <p className="text-gray-700 dark:text-gray-300 opacity-70">
//                   Cleansers for all skin types
//                 </p>
//               </div>
//             </div>
//           </div>

//         </div>
//       </div>
//     </section>
//   )
// }

// export default Categories



import React from 'react'

function Categories() {
  return (
    <section className="py-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold mb-12 text-center">Shop Our Categories</h2>

        <div className="flex flex-col lg:flex-row gap-6">

          {/* First Category */}
          <div className="w-full lg:w-1/2">
            <div className="relative group overflow-hidden rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
              <img 
                src="https://w4s5h3f6.delivery.rocketcdn.me/amina/wp-content/uploads/2021/07/main-hoem-shop-cat-1.jpg" 
                alt="" 
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute bottom-4 left-4">
                <h6 className="text-lg font-medium mb-2 flex items-center">
                  Shop Cleansers <i className="fa-solid fa-arrow-right ml-2"></i>
                </h6>
                <p className="text-gray-700 dark:text-gray-300 opacity-70">
                  Cleansers for all skin types
                </p>
              </div>
            </div>
          </div>

          {/* Second & Third Categories (lg ekran üçün sağda yan-yana) */}
          <div className="w-full lg:w-1/2 flex flex-col gap-6 lg:flex-row">
            
            {/* Second Category */}
            <div className="w-full lg:w-1/2">
              <div className="relative group overflow-hidden rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
                <img 
                  src="https://w4s5h3f6.delivery.rocketcdn.me/amina/wp-content/uploads/2021/07/main-hoem-shop-cat-2.jpg" 
                  alt="" 
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute bottom-4 left-4">
                  <h6 className="text-lg font-medium mb-2 flex items-center">
                    Sunscreens <i className="fa-solid fa-arrow-right ml-2"></i>
                  </h6>
                  <p className="text-gray-700 dark:text-gray-300 opacity-70">
                    Cleansers for all skin types
                  </p>
                </div>
              </div>
            </div>

            {/* Third Category */}
            <div className="w-full lg:w-1/2">
              <div className="relative group overflow-hidden rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
                <img 
                  src="https://w4s5h3f6.delivery.rocketcdn.me/amina/wp-content/uploads/2021/07/main-hoem-shop-cat-3.jpg" 
                  alt="" 
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute bottom-4 left-4">
                  <h6 className="text-lg font-medium mb-2 flex items-center">
                    Face Oils <i className="fa-solid fa-arrow-right ml-2"></i>
                  </h6>
                  <p className="text-gray-700 dark:text-gray-300 opacity-70">
                    Cleansers for all skin types
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}

export default Categories
