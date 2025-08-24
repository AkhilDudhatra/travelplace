import React, { useState } from "react";
import { Carousel } from "react-bootstrap";
import { FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa";
import bannerImg from "../../assets/banner_about.jpg";

import image1 from "../../../src/assets/team-member-1.jpg";
import image2 from "../../../src/assets/team-member-2.jpg";
import image3 from "../../../src/assets/team-member-3.jpg";
import image4 from "../../../src/assets/team-member-4.jpg";
import Footer from "../Footer/Footer";

const FullWidthCardsWithButton = () => {
  const loadedImages = [image1, image2, image3, image4];
  const buttonTexts = [
    { title: "Robin Cook", subtitle: "Marketing Officer" },
    { title: "Bob Smith", subtitle: "Founder" },
    { title: "Patrick Henderson", subtitle: "Chairmain" },
    { title: "Brent Grundy", subtitle: "Executive Officer" },
  ];

  const chunkedImages = Array.from({ length: Math.ceil(loadedImages.length / 2) }, (_, i) =>
    loadedImages.slice(i * 2, i * 2 + 2)
  );

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <>
      {/* Banner Section */}
      <div className="banner-container">
        <img src={bannerImg} alt="Banner" className="img-fluid banner-img" />
        <div className="banner-overlay"></div>
        <h1 className="banner-text">Testimonials</h1>
      </div>

      <div style={{ backgroundColor: "#f2f2f2", padding: "50px 0" }}>
        <div className="container mt-5">
          <Carousel
            interval={3000}
            pause="hover"
            indicators={false}
            controls={false}
            wrap={true}
            activeIndex={activeIndex}
            onSelect={(selectedIndex) => setActiveIndex(selectedIndex)}
          >
            {chunkedImages.map((imageGroup, groupIndex) => (
              <Carousel.Item key={groupIndex}>
                <div className="row justify-content-center">
                  {imageGroup.slice(0, 2).map((image, index) => (
                    <div className="col-md-6 mb-4" key={index}>
                      <div
                        className="card text-center p-4 h-100"
                        style={{ backgroundColor: "#f5f5f5", border: "1px solid #ddd" }}
                      >
                        <img
                          src={image}
                          alt={`Card ${index + 1}`}
                          className="mx-auto"
                          style={{
                            width: "100px",
                            height: "100px",
                            objectFit: "cover",
                            marginBottom: "20px",
                          }}
                        />
                        <h5 className="fw-bold mb-1">{buttonTexts[(groupIndex * 2 + index) % buttonTexts.length].title}</h5>
                        <h6 className="text-muted mb-3">
                          {buttonTexts[(groupIndex * 2 + index) % buttonTexts.length].subtitle}
                        </h6>
                        <p style={{ fontSize: "14px", color: "#333" }}>
                          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                          labore et dolore magna aliqua.
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Carousel.Item>
            ))}
          </Carousel>

          {/* Carousel Indicators */}
          <div className="d-flex justify-content-center mt-3">
            {chunkedImages.map((_, index) => (
              <button
                key={index}
                type="button"
                className="mx-1 rounded-circle border-0"
                style={{
                  width: "12px",
                  height: "12px",
                  backgroundColor: activeIndex === index ? "#3367C1" : "#ccc",
                  transition: "background-color 0.3s ease",
                }}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default FullWidthCardsWithButton;
