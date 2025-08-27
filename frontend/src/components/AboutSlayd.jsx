import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const AboutSlayd = () => {
  return (
    <section className="   bg-[#f3f2ee] h-[500px] md:h-[500px] flex items-center justify-center py-12">
      <Swiper
        navigation={true}
        modules={[Navigation]}
        className="w-full max-w-5xl px-4 people-say-slider"
      >
        {/* Slide 1 */}
        <SwiperSlide>
          <div className="text-center mt-12 md:mt-20">
            <p className="text-[20px] md:text-[22px] my-6">What People Say</p>
            <h2 className="text-lg md:text-2xl leading-relaxed">
              “Thank you so much for your help. I'm good to go. <br />
              Amina did exactly what you said it does. The service was <br />
              excellent. I would be lost without Amina."
            </h2>
            <b className="block text-[18px] md:text-[22px] mt-10">Ruth Blackburn</b>
            <span className="block opacity-70 mt-5 md:text-[20px]">Amina Customer</span>
          </div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <div className="text-center mt-12 md:mt-20">
            <p className="text-[20px] md:text-[22px] my-6">What People Say</p>
            <h2 className="text-lg md:text-2xl leading-relaxed">
              “It’s really wonderful. Thank you for making it painless, <br />
              pleasant and most of all hassle free! <br />
              Great job, I will definitely be ordering again!”
            </h2>
            <b className="block text-[18px] md:text-[22px] mt-10">Fonzie V.</b>
            <span className="block opacity-70 mt-5 md:text-[20px]">Amina Customer</span>
          </div>
        </SwiperSlide>

        {/* Slide 3 */}
        <SwiperSlide>
          <div className="text-center mt-12 md:mt-20">
            <p className="text-[20px] md:text-[22px] my-6">What People Say</p>
            <h2 className="text-lg md:text-2xl leading-relaxed">
              “It fits our needs perfectly. I’d be lost without Amina. I just can’t <br />
              get enough of Amina. I want to get a T-Shirt with Amina <br />
              on it so I can show it off to everyone.”
            </h2>
            <b className="block text-[18px] md:text-[22px] mt-10">Koral E.</b>
            <span className="block opacity-70 mt-5 md:text-[20px]">Amina Customer</span>
          </div>
        </SwiperSlide>

        {/* Slide 4 */}
        <SwiperSlide>
          <div className="text-center mt-12 md:mt-20">
            <p className="text-[20px] md:text-[22px] my-6">What People Say</p>
            <h2 className="text-lg md:text-2xl leading-relaxed">
              “Thank you so much for your help. I'm good to go. <br />
              Amina did exactly what you said it does. The service was <br />
              excellent. I would be lost without Amina."
            </h2>
            <b className="block text-[18px] md:text-[22px] mt-10">Ruth Blackburn</b>
            <span className="block opacity-70 mt-5 md:text-[20px]">Amina Customer</span>
          </div>
        </SwiperSlide>
      </Swiper>
    </section>
  );
};

export default AboutSlayd;
