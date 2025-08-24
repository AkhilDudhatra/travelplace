import React from "react";
import { useNavigate } from "react-router-dom";
import bannerImg from "../../assets/banner_about.jpg";
import Footer from '../Footer/Footer'

// Destination images
import image1 from "../../assets/package-main-photo-1.jpg";
import image2 from "../../assets/package-main-photo-3.jpg";
import image3 from "../../assets/package-main-photo-4.jpg";
import image4 from "../../assets/package-main-photo-5.jpg";
import image5 from "../../assets/package-main-photo-6.jpg";
import image6 from "../../assets/package-main-photo-7.jpg";


const loadedImages = [image1, image2, image3, image4, image5, image6];

const Destination = () => {
  const navigate = useNavigate();

  const buttonTexts = [
    <>
      3 days in Buenos Aires <br /> ($ 5000 / Person) <br /> <span style={{ color: "#56D856" }}>(Avaiable for Booking)</span>
    </>,
    <>
      7 days in Buenos Aires <br /> ($ 25 / Person) <br /> <span style={{ color: "#FF5245" }}>(Not Avaiable for Booking)</span>
    </>,
    <>
      12 days in Buenos Aires <br /> ($ 30 / Person) <br /> <span style={{ color: "#56D856" }}>(Avaiable for Booking)</span>
    </>,
    <>
      3 days in Bangkok <br /> ($ 22 / Person) <br /> <span style={{ color: "#FF5245" }}>(Not Avaiable for Booking)</span>
    </>,
    <>
      5 days in Bangkok <br /> ($ 34 / Person) <br /> <span style={{ color: "#56D856" }}>Avaiable for Booking</span>
    </>,
    <>
      8 days in Bangkok <br /> ($ 80 / Person) <br /> <span style={{ color: "#FF5245" }}>(Not Avaiable for Booking)</span>
    </>,
  ];


  const routes = [
    "/buenos_3",
    "/buenos_7",
    "/buenos_12",
    "/bangkok_3",
    "/bangkok_5",
    "/bangkok_8",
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
        <h1 className="banner-text">Packages</h1>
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
                    className="destinationButton w-100 rounded-0 p-1 text-light mt-auto fw-bold fs-5"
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
