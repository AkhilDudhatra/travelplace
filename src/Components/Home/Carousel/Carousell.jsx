import React, { useEffect, useState } from "react";
import banner1 from "../Carousel/banner_1.jpg";
import banner2 from "../Carousel/banner_2.jpg";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Carousel.css";

const Carousell = () => {
  const [activeItem, setActiveItem] = useState(0);
  const [animatedElements, setAnimatedElements] = useState([]);

  const items = [
    {
      image: banner1,
      title: "EXPLORE THE WORLD",
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae doloremque rerum amet vel sint corruption.",
      buttonText: "READ MORE",
    },
    {
      image: banner2,
      title: "THE WORLD IS SO BEAUTIFUL",
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae doloremque rerum amet vel sint corruption.",
      buttonText: "READ MORE",
    },
  ];

  useEffect(() => {
    setAnimatedElements([]);
    const timer1 = setTimeout(() => setAnimatedElements([0]), 300);
    const timer2 = setTimeout(() => setAnimatedElements([0, 1]), 600);
    const timer3 = setTimeout(() => setAnimatedElements([0, 1, 2]), 900);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [activeItem]);

  return (
    <div className="carousel-wrapper position-relative">
      <div
        id="carouselExampleCaptions"
        className="carousel slide"
        data-bs-ride="carousel"
      >
        <div className="carousel-indicators">
          {items.map((_, index) => (
            <button
              key={index}
              type="button"
              data-bs-target="#carouselExampleCaptions"
              data-bs-slide-to={index}
              className={activeItem === index ? "active" : ""}
              aria-current={activeItem === index}
              aria-label={`Slide ${index + 1}`}
            />
          ))}
        </div>

        <div className="carousel-inner">
          {items.map((item, index) => (
            <div
              key={index}
              className={`carousel-item ${
                activeItem === index ? "active" : ""
              }`}
            >
              <img
                src={item.image}
                className="d-block w-100 fixed-height-image"
                style={{ height: "70vh", objectFit: "cover" }}
                alt={`Slide ${index + 1}`}
              />

              <div className="carousel-caption d-none d-md-block text-start">
                <div className="caption-content">
                  <h1
                    className={`title ${
                      animatedElements.includes(0)
                        ? "fw-bold fs-1 animate-in"
                        : ""
                    }`}
                  >
                    {item.title}
                  </h1>
                  <p
                    className={`text ${
                      animatedElements.includes(1)
                        ? "text-dark fs-5 animate-in"
                        : ""
                    }`}
                  >
                    {item.text}
                  </p>
                  <button
                    className={`btn action-btn text-light rounded-pill ${
                      animatedElements.includes(2) ? "animate-in" : ""
                    }`}
                  >
                    {item.buttonText}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Navigation Buttons */}
        <button
          className="carousel-control-prev custom-prev-btn"
          type="button"
          onClick={() =>
            setActiveItem((prev) => (prev === 0 ? items.length - 1 : prev - 1))
          }
        >
          <span
            className="carousel-control-prev-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Previous</span>
        </button>

        <button
          className="carousel-control-next custom-next-btn"
          type="button"
          onClick={() =>
            setActiveItem((prev) => (prev === items.length - 1 ? 0 : prev + 1))
          }
        >
          <span
            className="carousel-control-next-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

     
    </div>
  );
};

export default Carousell;
