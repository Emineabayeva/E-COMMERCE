import React from 'react'

const AboutImg = () => {
  return (
    <section className="about-img bg-[#f3f2ee] flex flex-col lg:flex-row justify-center items-center py-12 lg:py-20">
      {/* Sol Şəkil */}
      <div className="about-left flex justify-center lg:justify-end lg:mr-12 mb-8 lg:mb-0">
        <img
          src="https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/07/about-page-image-2.jpg"
          alt="About Left"
          className="w-[280px] sm:w-[320px] md:w-[380px] lg:w-[400px] h-[280px] sm:h-[350px] md:h-[400px] lg:h-[430px] object-cover rounded-md"
        />
      </div>

      {/* Sağ Şəkil */}
      <div className="about-right flex justify-center lg:justify-start lg:ml-12">
        <img
          src="https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/07/about-page-image.jpg"
          alt="About Right"
          className="w-[320px] sm:w-[380px] md:w-[430px] lg:w-[500px] h-[360px] sm:h-[450px] md:h-[500px] lg:h-[550px] object-cover rounded-md"
        />
      </div>
    </section>
  )
}

export default AboutImg
