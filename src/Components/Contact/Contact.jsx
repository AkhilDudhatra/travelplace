import React from "react";
import bannerImg from "../../assets/banner_about.jpg";
import "../../Components/Contact/Contact.css";
import Footer from "../Footer/Footer";

const Contact = () => {
  return (
    <div>
      {/* Banner Section */}
      <div className="contactbg">
        <div className="banner-container">
          <img src={bannerImg} alt="Banner" className="img-fluid banner-img" />
          <div className="banner-overlay"></div>
          <h1 className="banner-text">Contact Us</h1>
        </div>

        <div className="container">
          <div className="row mt-5 mb-5">
            <div className="col-md-7 mt-5">
              <h4 className="contact-heading">Contact Form</h4>

              <form className="mt-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Name"
                  name="name"
                />
                <br />
                <input
                  type="tel"
                  className="form-control"
                  placeholder="Phone"
                  name="number"
                />
                <br />
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email Address"
                  name="email"
                />
                <br />
                <textarea
                  className="form-control"
                  placeholder="Message"
                  name="message"
                  style={{ height: "200px" }}
                ></textarea>
                <br />
                <button
                  type="submit"
                  className="contacSubmitBtn btn-primary mb-3"
                >
                  submit
                </button>
              </form>
            </div>
            <div className="col-md-5 mb-5 mt-5">
              <h4 className="contact-heading">Contact Information</h4>

              <div className="contactBtn text-center text-light mt-3">
                <b className="fw-bold fs-3">Address</b>
                <br />
                3153 Foley Street
                <br />
                Miami, FL 33176
              </div>
              <br />
              <div className="contactBtn text-center text-light">
                <b className="fw-bold fs-3">Email Address</b>
                <br />
                Office 1: 954-648-1802
                <br />
                Office 2: 963-612-1782
              </div>
              <br />
              <div className="contactBtn text-center text-light">
                <b className="fw-bold fs-3">Phone</b>
                <br />
                sales@yourwebsite.com
                <br />
                support@yourwebsite.com
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <h4 className="contact-heading">Address in Map</h4>
        <div className="mt-5">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.7984942948483!2d72.55710397509205!3d23.0311697791678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84ac54a18239%3A0x558f4eb0ff0df853!2sMaxgen%20Technologies%20Pvt.Ltd%20%7C%20Web%20Development%20Company%20%2CMobile%20App%20Development%20Company%20in%20Ahmedabad!5e0!3m2!1sen!2sin!4v1744257121810!5m2!1sen!2sin"
            width="600"
            height="450"
            style={{width:"100%"}}
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
