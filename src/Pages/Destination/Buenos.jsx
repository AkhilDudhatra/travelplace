import React from "react";
import { useNavigate } from "react-router-dom";
import bannerImg from "../../assets/banner_about.jpg";
import '../../Components/Destination/Destination.css'


// Destination images
import image1 from "../../assets/package-main-photo-1.jpg";
import image2 from "../../assets/package-main-photo-3.jpg";
import image3 from "../../assets/package-main-photo-4.jpg";
import Footer from "../../Components/Footer/Footer";

const loadedImages = [image1, image2, image3];

const Destination = () => {
  const navigate = useNavigate();

  const buttonTexts = [
    <>
      3 days in Buenos Aires <br /> ($ 5000 / Person) <br />{" "}
      <span style={{ color: "#56D856" }}>(Avaiable for Booking)</span>
    </>,
    <>
      7 days in Buenos Aires <br /> ($ 25 / Person) <br />{" "}
      <span style={{ color: "#FF5245" }}>(Not Avaiable for Booking)</span>
    </>,
    <>
      12 days in Buenos Aires <br /> ($ 30 / Person) <br />{" "}
      <span style={{ color: "#56D856" }}>(Avaiable for Booking)</span>
    </>,
  ];

  const routes = ["/buenos_3", "/buenos_7", "/buenos_12"];

  const handleButtonClick = (path) => {
    navigate(path);
  };

  return (
    <>
      {/* Banner Section */}
      <div className="banner-container">
        <img src={bannerImg} alt="Banner" className="img-fluid banner-img" />
        <div className="banner-overlay"></div>
        <h1 className="banner-text">Buenos Aires, Argentina</h1>
      </div>

      <div>
      

      <div className='container mt-5'>
        <div className='row text-center'>
          <div className='col-md-12 '>
            <h1 className='fw-bold'>Buenos Aires Tours & Vacations</h1>
            <p>Mei ut errem legimus periculis, eos liber epicurei necessitatibus eu, facilisi postulant vel no. Ad mea commune disputando, cu vel choro exerci. Pri et oratio iisque atomorum, enim detracto mei ne, id eos soleat iudicabit. Ne reque reformidans mei, rebum delicata consequuntur an sit. Sea ad audire utamur. Ut mei ridens minimum intellegat, perpetua euripidis te qui, ad consul intellegebat comprehensam eum.</p>
            <h1 className='fw-bold'>Share Now</h1>
          </div>
        </div>
      </div>
    </div>

      {/* Cards Section */}
      <div
        className="position-relative w-100 bg-cover bg-center py-5 mt-5"
        style={{
          backgroundImage: "url('https://via.placeholder.com/1920x1080')", backgroundColor:"#f2f2f2"
        }}
      >
        <div className="container position-relative z-1">
          <div className="text-center mb-5">
          <h1 className="text-center fw-bold">Bangkok Packages</h1>
          <p>Vis constituto complectitur an, modo falli eirmod ea has.</p>
          </div>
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
                      <i className="fa-solid fa-magnifying-glass-plus text-light fs-5"></i>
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
      <Footer />

    </>
  );
};

export default Destination;
