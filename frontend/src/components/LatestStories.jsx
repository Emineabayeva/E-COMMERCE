import React from "react";

const LatestStories = () => {
  const stories = [
    {
      img: "https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/06/whats-best-face-mask-slide-featured.jpg",
      category: "BEAUTY",
      title: "What’s the best face mask you for you?",
      link: "#",
      aos: "flip-left",
    },
    {
      img: "https://w4s5h3f6.delivery.rocketcdn.me/amina/wp-content/uploads/2021/08/demo-footer-image-2048x810.jpeg",
      category: "BEAUTY",
      title: "Hand creams are so important during winter time.",
      link: "#",
      aos: "flip-up",
      hideMobile: true,
    },
    {
      img: "https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/07/tips-on-perfect-skin-featured.jpg",
      category: "BEAUTY",
      title: "Tips on how to get the perfect skin",
      link: "#",
      aos: "flip-left",
      hideTablet: true,
    },
  ];

  return (
    <section className="py-10">
      <div className="container mx-auto px-4">
        <h2 className="text-center text-3xl font-bold mb-3">Latest Stories</h2>
        <p className="text-center text-gray-500 mb-10">
          Stay updated with everything people experience with skincare and beauty.
        </p>

        <div className="flex flex-wrap justify-center gap-8">
          {stories.map((story, idx) => (
            <div
              key={idx}
              data-aos={story.aos}
              className={`w-full sm:w-[345px] md:w-[340px] lg:w-[420px] flex-shrink-0 ${
                story.hideMobile ? "hidden sm:block" : ""
              } ${story.hideTablet ? "hidden lg:block" : ""}`}
            >
              <div className="overflow-hidden rounded-lg shadow-lg">
                <img
                  src={story.img}
                  alt={story.title}
                  className="w-full h-[330px] object-cover"
                />
                <ul className="mt-4 ml-4">
                  <li>
                    <article className="text-xs font-bold mb-2">{story.category}</article>
                  </li>
                </ul>
                <h3 className="text-lg font-semibold mb-2 px-4">{story.title}</h3>
                <a href={story.link} className="text-black opacity-80 px-4 inline-block mb-4">
                  Read More
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestStories;
