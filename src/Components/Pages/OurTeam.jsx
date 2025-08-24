import React from "react";
import { Carousel } from "react-bootstrap";
import { FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa";
import bannerImg from "../../assets/banner_about.jpg";

// Images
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
    { title: "Patrick Henderson", subtitle: "Chairman" },
    { title: "Brent Grundy", subtitle: "Executive Officer" },
  ];

  // Duplicate once for carousel simulation
  const chunkedImages = [loadedImages, loadedImages];

  return (
    <>
      {/* Banner Section */}
      <div className="position-relative w-100" style={{ height: "300px", overflow: "hidden" }}>
        <img src={bannerImg} alt="Banner" className="w-100 h-100 object-fit-cover" />
        <div className="position-absolute top-0 start-0 w-100 h-100" style={{ backgroundColor: "rgba(0,0,0,0.4)" }}></div>
        <h1 className="position-absolute top-50 start-50 translate-middle text-white fw-bold text-center">
          Team Member
        </h1>
      </div>

      {/* Carousel Cards Section */}
      <div className="bg-light py-5">
        <div className="container">
          <Carousel interval={3000} pause="hover" indicators={false} controls={false} wrap={true}>
            {chunkedImages.map((imageGroup, groupIndex) => (
              <Carousel.Item key={groupIndex}>
                <div className="row">
                  {imageGroup.map((image, index) => (
                    <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4" key={index}>
                      <div className="card h-100 shadow-sm">
                        <div className="position-relative">
                          <img src={image} alt={`Card ${index + 1}`} className="card-img-top" style={{ height: "280px", objectFit: "cover" }} />
                          <div className="position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center bg-dark bg-opacity-50 opacity-0 hover-opacity-100 transition">
                            <div className="d-flex gap-3">
                              <a href="#" className="text-white fs-4"><FaFacebook /></a>
                              <a href="#" className="text-white fs-4"><FaTwitter /></a>
                              <a href="#" className="text-white fs-4"><FaLinkedin /></a>
                            </div>
                          </div>
                        </div>
                        <div className="card-body text-center p-2">
                          <button className="border-0 w-100 text-white fw-bold" style={{ backgroundColor: "#3367C1" }}>
                            <div className="fs-5">{buttonTexts[index % buttonTexts.length].title}</div>
                            <small>{buttonTexts[index % buttonTexts.length].subtitle}</small>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Carousel.Item>
            ))}
          </Carousel>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default FullWidthCardsWithButton;
