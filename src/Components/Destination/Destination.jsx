import React from "react";
import { useNavigate } from "react-router-dom";
import bannerImg from "../../assets/banner_about.jpg";
import "../Destination/Destination.css";

// Destination images
import image1 from "../../assets/destination-2.jpg";
import image2 from "../../assets/destination-3.jpg";
import image3 from "../../assets/destination-4.jpg";
import image4 from "../../assets/destination-5.jpg";
import image5 from "../../assets/destination-6.jpg";
import image6 from "../../assets/destination-7.jpg";
import Footer from "../Footer/Footer";

const loadedImages = [image1, image2, image3, image4, image5, image6];

const Destination = () => {
  const navigate = useNavigate();

  const buttonTexts = [
    "Bangkok, Thailand",
    "Greenville, South Carolina",
    "Buenos Aires, Argentina",
    "Los Cabos, Mexico",
    "Marrakesh, Morocco",
    "Salina Island, Italy",
  ];

  const routes = [
    "/Bangkok, Thailand",
    "/Greenville, South Carolina",
    "/Buenos Aires, Argentina",
    "/Los Cabos, Mexico",
    "/Marrakesh, Morocco",
    "/Salina Island, Italy",
  ];

  const handleButtonClick = (path) => {
    navigate(path);
  };

  return (
    <>
      {/* Banner Section */}
      <div className="banner-container">
        <img src={bannerImg} alt="Banner" className="img-fluid banner-img" />
        <div className="banner-overlay"></div>
        <h1 className="banner-text">Destinations</h1>
      </div>

      {/* Cards Section */}
      <div
        className="position-relative w-100 bg-cover bg-center py-5"
        style={{
          backgroundImage: "url('https://via.placeholder.com/1920x1080')",
        }}
      >
        <div className="container position-relative z-1">
          <div className="row row-cols-1 row-cols-md-3 g-4">
            {loadedImages.map((image, index) => (
              <div className="col" key={index}>
                <div className="card bg-white shadow-sm rounded-2xl overflow-hidden destination-card">
                  <div className="image-wrapper">
                    <img
                      src={image}
                      alt={`Card ${index + 1}`}
                      className="card-img"
                    />
                    <div className="image-overlay">
                    <i class="fa-solid fa-magnifying-glass-plus text-light fs-5"></i>
                    </div>
                  </div>
                  <button
                    className="destinationButton w-100 rounded-0 p-3 text-light mt-auto fw-bold fs-5"
                    onClick={() => handleButtonClick(routes[index])}
                  >
                    {buttonTexts[index]}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer/>
    </>
  );
};

export default Destination;
