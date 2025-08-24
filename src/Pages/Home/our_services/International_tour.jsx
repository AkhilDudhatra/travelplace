import React from "react";
import Footer from "../../../Components/Footer/Footer";
import bannerImg from "../../../assets/banner_about.jpg";
import Img from "../../../assets/service-1.jpg";
import "../our_services/our_services.css";
import { Link } from "react-router-dom";

const International_tour = () => {
  return (
    <div>
      {/* Banner Section */}
      <div className="banner-container">
        <img src={bannerImg} alt="Banner" className="img-fluid banner-img" />
        <div className="banner-overlay"></div>
        <h1 className="banner-text">International Tour</h1>
      </div>
      <div className="container mt-5">
        <div className="row">
          <div className="col-lg-8 col-md-12 col-sm-12 mb-3">
            <div>
              <img
                src={Img}
                alt="International Tour"
                className="img-fluid rounded w-100"
              />
            </div>

            <div className="mt-5" style={{ textAlign: "justify" }}>
              <h6 className="mb-3">
                Lorem ipsum dolor sit amet, porro dicam docendi mei an. Vis
                paulo euismod delectus an. Te has prima fierent, suscipit
                platonem necessitatibus nec cu. Eu cum justo munere malorum, quo
                cu quando adipisci, ex porro ceteros duo. Has cu aeterno
                fastidii vituperatoribus, duo ea nihil percipitur.
              </h6>
              <h6 className="mb-3">
                Ne mea quaestio tincidunt, modus cetero singulis et per. Vix ne
                fuisset senserit. Partem instructior ne per. Ea est erant
                forensibus, pri ne prima mucius dictas, in cum graeci corpora
                volutpat. Cum ea virtute feugait delicatissimi, reque clita vel
                at, habeo luptatum et eam.
              </h6>
              <h6 className="mb-3">
                Id duo alia animal apeirian, cum persius aliquam incorrupte et.
                Utinam deleniti ponderum ex mel, adhuc singulis democritum has
                ad, te duo postea antiopam consectetuer. Sit stet tractatos
                definiebas no, malis libris delicata mei te. At dicit habemus
                adversarium eam, falli error quo ex, no mel altera cetero
                officiis. Has ad affert putent epicuri, alia dolorem scriptorem
                sea an.
              </h6>
            </div>
          </div>

          <div className="col-lg-4 col-md-12 col-sm-12 mb-3">
            <div>
              <h4 className="contact-heading">All Services</h4>
            </div>
            <div className="p-2 TourBtn">
              <Link to="/international-tour">
                <button>
                  <i className="fa-solid fa-circle-right"></i> International
                  Tour
                </button>
              </Link>
              <Link to="/adventure-tour">
                <button>
                  <i className="fa-solid fa-circle-right"></i> Adventure
                  Tour
                </button>
              </Link>
              <br />
              <Link to="/business-tour">
                <button>
                  <i className="fa-solid fa-circle-right"></i> Business-Tour
                </button>
              </Link>
              <br />
              <Link to="/domestic-tour">
                <button>
                  <i className="fa-solid fa-circle-right"></i> Domestic-Tour
                </button>
              </Link>
              <br />
              <Link to="/medical-tour">
                <button>
                  <i className="fa-solid fa-circle-right"></i> Medical-Tour
                </button>
              </Link>
              <br />
              <Link to="/religious-tour">
                <button>
                  <i className="fa-solid fa-circle-right"></i> Religious-Tour
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default International_tour;
