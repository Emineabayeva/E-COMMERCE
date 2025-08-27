

import React, { useState } from "react";

const YouTubeEmbed = ({ videoId }) => {
  return (
    <div className="w-full">
      <iframe
        src={`https://www.youtube.com/embed/${videoId}`}
        title="YouTube video player"
        className="w-full h-[570px] md:h-[530px] sm:h-[450px] xs:h-[400px] border-0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      ></iframe>
    </div>
  );
};

const YoutubeVideo = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handleOutsideClick = (event) => {
    if (event.target === event.currentTarget) setIsModalOpen(false);
  };

  return (
    <section
      className="relative w-full h-[700px] md:h-[570px] sm:h-[400px] bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://w4s5h3f6.delivery.rocketcdn.me/amina/wp-content/uploads/2021/07/main-home-video-image-scaled.jpg')",
      }}
    >
      {/* Play Button */}
      <button
        onClick={openModal}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-black rounded-full p-[35px] sm:p-[30px] text-[25px] sm:text-[20px] cursor-pointer"
      >
        <i className="fa-solid fa-play text-[25px] sm:text-[20px]"></i>
      </button>

      {/* Modal */}
      {isModalOpen && (
        <div
          onClick={handleOutsideClick}
          className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50"
        >
          <div className="relative w-[70%]">
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute -top-10 right-0 md:-top-12 text-white text-4xl md:text-5xl cursor-pointer"
            >
              &times;
            </button>

            <YouTubeEmbed videoId="jsUqFfRzVio" />
          </div>
        </div>
      )}
    </section>
  );
};

export default YoutubeVideo;
