import React, { useState } from "react";
// import Img from "../../../assets/service-1.jpg";
// import Img from "../../../assets/service-1.jpg";
// import Img from "../../../assets/service-1.jpg";
// import Img from "../../../assets/service-1.jpg";
// import Img from "../../../assets/service-1.jpg";
// import Img from "../../../assets/service-1.jpg";


const Tour = () => {
  const tours = [
    {
      name: "International Tour",
      img: tourImg1,
      description: "This is International Tour content.",
    },
    {
      name: "Adventure Tour",
      img: tourImg2,
      description: "This is Adventure Tour content.",
    },
    {
      name: "Business Tour",
      img: tourImg3,
      description: "This is Business Tour content.",
    },
    {
      name: "Domestic Tour",
      img: tourImg4,
      description: "This is Domestic Tour content.",
    },
    {
      name: "Medical Tour",
      img: tourImg5,
      description: "This is Medical Tour content.",
    },
    {
      name: "Religious Tour",
      img: tourImg6,
      description: "This is Religious Tour content.",
    },
  ];

  const [selectedTour, setSelectedTour] = useState(tours[0]);

  return (
    <div>
      {/* Banner Section */}
      <div className="banner-container">
        <img src={bannerImg} alt="Banner" className="img-fluid banner-img" />
        <div className="banner-overlay"></div>
        <h1 className="banner-text">{selectedTour.name}</h1>
      </div>

      <div className="container mt-5">
        <div className="row">
          {/* Left Column - Tour Content */}
          <div className="col-lg-8 col-md-12 col-sm-12 mb-3">
            <img
              src={selectedTour.img}
              alt={selectedTour.name}
              className="img-fluid rounded w-100 mb-4"
            />
            <h5 style={{ textAlign: "justify" }}>{selectedTour.description}</h5>
          </div>

          {/* Right Column - Buttons */}
          <div className="col-lg-4 col-md-12 col-sm-12 mb-3">
            <h4 className="contact-heading">All Services</h4>
            <div className="p-2 TourBtn">
              {tours.map((tour, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedTour(tour)}
                  className="d-block mb-2"
                >
                  <i className="fa-solid fa-circle-right me-2"></i>
                  {tour.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Tour;
