import React from "react";

const ContactRedefining = () => {
  return (
    <section
      className="relative w-full h-[470px] bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://w4s5h3f6.delivery.rocketcdn.me/amina/wp-content/uploads/2021/07/contact-us-hero-image.jpg')",
      }}
    >
      <div className="container mx-auto h-full flex flex-col justify-center items-center text-center text-white">
        <h1 className="text-[39px] sm:text-[30px] font-semibold leading-snug">
          “Redefining the love essentials industry for <br />
          <span className="ml-20 sm:ml-1">for modern consumers”</span>
        </h1>

        {/* Scroll link */}
        <div className="absolute bottom-6 sm:bottom-4 left-1/2 -translate-x-1/2">
          <a
            href="#scroll-map"
            className="text-white text-[20px] sm:text-[19px] hover:underline"
          >
            Scroll Down
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactRedefining;
