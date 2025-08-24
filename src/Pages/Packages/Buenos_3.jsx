import React, { useState } from "react";
import bannerImg from "../../assets/banner_about.jpg";
import Footer from "../../Components/Footer/Footer";
import "../../../src/Components/Packages/Packages.css";
import img1 from "../../../src/Components/Packages/package1.jpg";
import img2 from "../../../src/Components/Packages/package2.jpg";
import img3 from "../../../src/Components/Packages/package3.jpg";
import { Link } from "react-router-dom";

const Buenos_3 = () => {
  const [persons, setPersons] = useState(1);
  const [activeTab, setActiveTab] = useState(1);
  const pricePerPerson = 5000;
  const totalPrice = persons * pricePerPerson;

  const handleChange = (e) => {
    setPersons(parseInt(e.target.value));
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 1:
        return (
          <div>
            <div className="container packageImg">
              <div className="row">
                <div className="col-lg-4">
                  <img src={img1} />
                </div>
                <div className="col-lg-4">
                  <img src={img2} />
                </div>
                <div className="col-lg-4">
                  <img src={img3} />
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div class="container">
            <div class="row">
              <div class="col-md-6 mb-3">
                <div class="ratio ratio-16x9">
                  <iframe
                    src="https://www.youtube.com/embed/VIDEO_ID_1"
                    title="Video 1"
                    allowfullscreen
                  ></iframe>
                </div>
              </div>
              <div class="col-md-6 mb-3">
                <div class="ratio ratio-16x9">
                  <iframe
                    src="https://www.youtube.com/embed/VIDEO_ID_2"
                    title="Video 2"
                    allowfullscreen
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div class="container my-4">
            <div class="table-responsive">
              <table class="table table-bordered custom-table mb-0">
                <tbody>
                  <tr>
                    <td className="fw-bold">Detail Location </td>
                    <td>Location Here</td>
                  </tr>
                  <tr>
                    <td className="fw-bold">Tour Start Date </td>
                    <td>2025/05/08</td>
                  </tr>
                  <tr>
                    <td className="fw-bold">Tour End Date </td>
                    <td>2025/05/10</td>
                  </tr>
                  <tr>
                    <td className="fw-bold">Last Booking Date </td>
                    <td>2025/05/04</td>
                  </tr>
                  <tr>
                    <td className="fw-bold">Address in Map </td>
                    <td>
                      <iframe
                        src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d471120.33692476567!2d72.6824169!3d22.7049018!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcca3b4ef90cbd%3A0xa0b3812e88e88e87!2sBuenos%20Aires%2C%20Argentina!5e0!3m2!1sen!2sin!4v1744967809444!5m2!1sen!2sin"
                        width="100%"
                        height="450"
                        allowfullscreen=""
                        loading="lazy"
                        referrerpolicy="no-referrer-when-downgrade"
                      ></iframe>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        );
      case 4:
        return (
          <div>
            <p>
              Lorem ipsum dolor sit amet, an labores explicari qui, eu nostrum
              copiosae argumentum has. Latine propriae quo no, unum ridens
              expetenda id sit, at usu eius eligendi singulis. Sea ocurreret
              principes ne. At nonumy aperiri pri, nam quodsi copiosae
              intellegebat et, ex deserunt euripidis usu. Per ad ullum lobortis.
              Duo volutpat imperdiet ut, postea salutatus imperdiet ut per, ad
              utinam debitis invenire has.
              <br />
              <br />
              Liber utroque vim an, ne his brute vivendo, est fabulas consetetur
              appellantur an. In dolore legendos quo, ne ferri noluisse sed.
              Tantas eligendi at ius. Purto ipsum nemore sit ad.
            </p>
          </div>
        );
      case 5:
        return (
          <div>
            <p>
              Contrary to popular belief, Lorem Ipsum is not simply random text.
              It has roots in a piece of classical Latin literature from 45 BC,
              making it over 2000 years old. Richard McClintock, a Latin
              professor at Hampden-Sydney College in Virginia, looked up one of
              the more obscure Latin words, consectetur, from a Lorem Ipsum
              passage, and going through the cites of the word in classical
              literature, discovered the undoubtable source. Lorem Ipsum comes
              from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et
              Malorum" (The Extremes of Good and Evil) by Cicero.
              <br />
              <br />
              Liber utroque vim an, ne his brute vivendo, est fabulas consetetur
              appellantur an. In dolore legendos quo, ne ferri noluisse sed.
              Tantas eligendi at ius. Purto ipsum nemore sit ad.
            </p>
          </div>
        );
      case 6:
        return (
          <div>
            <p>
              There are many variations of passages of Lorem Ipsum available,
              but the majority have suffered alteration in some form, by
              injected humour, or randomised words which don't look even
              slightly believable. If you are going to use a passage of Lorem
              Ipsum, you need to be sure there isn't anything embarrassing
              hidden in the middle of text. All the Lorem Ipsum generators on
              the Internet tend to repeat predefined chunks as necessary.
              <br />
              <br />
              Liber utroque vim an, ne his brute vivendo, est fabulas consetetur
              appellantur an. In dolore legendos quo, ne ferri noluisse sed.
              Tantas eligendi at ius. Purto ipsum nemore sit ad.
            </p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div>
      {/* Banner Section */}
      <div className="banner-container">
        <img src={bannerImg} alt="Banner" className="img-fluid banner-img" />
        <div className="banner-overlay"></div>
        <h1 className="banner-text">
          3 days in Buenos Aires <br /> ( $5000 / Person)
        </h1>
      </div>

      <div className="container mt-5">
        <div className="row">
          {/* Left side with table */}
          <div className="col-lg-8">
            <h4 className="fw-bold">Tour Dates</h4>
            <hr />
            <table className="table table-bordered text-center mt-4">
              <thead className="fs-5">
                <tr>
                  <th>Tour Start Date</th>
                  <th>Tour End Date</th>
                  <th>Last Booking Date</th>
                </tr>
              </thead>
              <tbody className="fs-5 fw-bold">
                <tr>
                  <td>2025/05/08</td>
                  <td>2025/05/10</td>
                  <td style={{ color: "#56D856" }}>2025/05/04</td>
                </tr>
              </tbody>
            </table>

            <div className="mt-4">
              <h4 className="fw-bold">Tour Description</h4>
              <hr />
              <p>
                {/* Your existing description */}
                Lorem ipsum dolor sit amet, an labores explicari qui, eu nostrum
                copiosae argumentum has. Latine propriae quo no, unum ridens
                expetenda id sit, at usu eius eligendi singulis. Sea ocurreret
                principes ne. At nonumy aperiri pri, nam quodsi copiosae
                intellegebat et, ex deserunt euripidis usu. Per ad ullum
                lobortis. Duo volutpat imperdiet ut, postea salutatus imperdiet
                ut per, ad utinam debitis invenire has.
                <br />
                Liber utroque vim an, ne his brute vivendo, est fabulas
                consetetur appellantur an. In dolore legendos quo, ne ferri
                noluisse sed. Tantas eligendi at ius. Purto ipsum nemore sit ad.
                <br />
                Vix tale noluisse voluptua ad, ne brute altera democritum cum.
                Omnes ornatus qui et, te aeterno discere ocurreret sea. Tollit
                cetero cu usu, etiam evertitur id nec. Id pro unum pertinax
                oportere, vel ad ridens mollis. Ad ius meis suavitate
                voluptaria.
                <br />
                Mei ut errem legimus periculis, eos liber epicurei
                necessitatibus eu, facilisi postulant vel no. Ad mea commune
                disputando, cu vel choro exerci. Pri et oratio iisque atomorum,
                enim detracto mei ne, id eos soleat iudicabit. Ne reque
                reformidans mei, rebum delicata consequuntur an sit. Sea ad
                audire utamur. Ut mei ridens minimum intellegat, perpetua
                euripidis te qui, ad consul intellegebat comprehensam eum.
              </p>
            </div>
          </div>

          {/* Right Side Booking Section */}
          <div className="col-lg-4">
            <h4 className="fw-bold">Book Now</h4>
            <hr />
            <p className="fw-bold">Price (per Person)</p>
            <h2>
              <b>$</b> {pricePerPerson}
            </h2>
            <hr />
            <p className="fw-bold">Total Persons</p>
            <hr />

            <select
              className="form-select mb-3 w-25"
              value={persons}
              onChange={handleChange}
            >
              {[...Array(20)].map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
            <p className="fw-bold">Total Price</p>
            <h2 className="text-dark">
              <b>$</b> {totalPrice}
            </h2>
            <div>
              <Link to="/registration"><button className="seatBtn text-light rounded p-2 border-0">Book Your Seat</button></Link>
            </div>
          </div>
        </div>
      </div>

      {/* More Information Section */}
      <div className="container mt-5">
        <div className="row">
          <div className="col-lg-12">
            <h4 className="fw-bold">More Information</h4>
            <hr />

            {/* Horizontal Buttons */}
            <div className="d-flex flex-wrap gap-2 mb-4">
              {[
                "Tour Photos",
                "Tour videos",
                "Tour Information",
                "itinarary",
                "Policy",
                "Terms and Condition",
              ].map((label, index) => (
                <button
                  key={index + 1}
                  className={`fw-bold ${
                    activeTab === index + 1 ? " bookingBtn" : " bookedbtn"
                  }`}
                  onClick={() => setActiveTab(index + 1)}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Dynamic Tab Content */}
            <div className="p-4 rounded shadow-sm">{renderTabContent()}</div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Buenos_3;
