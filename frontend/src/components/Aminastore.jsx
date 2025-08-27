import React, { useEffect } from "react";
import PropsStore from "./PropsStore";
import AOS from "aos";
import "aos/dist/aos.css";

const Aminastore = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true }); // duration: animasiya müddəti, once: bir dəfə işləsin
  }, []);

  const images = [
    "https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/06/footer-gallery-image-1.png",
    "https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/06/footer-gallery-image-2.jpg",
    "https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/06/footer-gallery-image-3.jpg",
    "https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/06/footer-gallery-image-4.jpg",
    "https://w4s5h3f6.rocketcdn.me/amina/wp-content/uploads/2021/06/footer-gallery-image-5.jpg",
  ];

  return (
   <PropsStore/>
  );
};

export default Aminastore;
