import React, { useState } from "react";
import bannerImg from "../../assets/banner_about.jpg";
import Footer from "../../Components/Footer/Footer";
import "../../../src/Components/Packages/Packages.css";
import img1 from "../../../src/Components/Packages/package1.jpg";
import img2 from "../../../src/Components/Packages/package2.jpg";
import img3 from "../../../src/Components/Packages/package3.jpg";

const Buenos_3 = () => {
  const [persons, setPersons] = useState(1);
  const [activeTab, setActiveTab] = useState(1);
  const pricePerPerson = 25;
  const totalPrice = persons * pricePerPerson;

  const handleChange = (e) => setPersons(parseInt(e.target.value));

  const tabContents = {
    1: {
      title: "Tour Photos",
      content: ["Photo 1", "Photo 2", "Photo 3"],
      type: "photos"
    },
    2: {
      title: "Tour Videos",
      content: [
        "https://www.youtube.com/embed/Scxs7L0vhZ4",
        "https://www.youtube.com/embed/dQw4w9WgXcQ"
      ],
      type: "videos"
    },
    3: {
      title: "Tour Info",
      content: "Full tour info and description goes here.",
      type: "text"
    },
    4: {
      title: "Itinerary",
      content: "Detailed itinerary: city tour, museums, tango show, local food.",
      type: "text"
    },
    5: {
      title: "Policy",
      content: "Payment in advance, cancel 7 days prior, no refunds after deadline.",
      type: "text"
    },
    6: {
      title: "Terms & Conditions",
      content: "Travel insurance recommended. Company not liable for delays.",
      type: "text"
    }
  };

  const currentTab = tabContents[activeTab];

  return (
    <div>
      {/* Banner */}
      <div className="banner-container position-relative">
        <img
          src={bannerImg}
          alt="Banner"
          className="img-fluid w-100"
          style={{ height: "50vh", objectFit: "cover" }}
        />
        <div className="position-absolute top-50 start-50 translate-middle text-white text-center">
          <h1 className="fw-bold">
            7 days in Buenos Aires <br />(${pricePerPerson} / Person)
          </h1>
        </div>
      </div>

      {/* Tour Info & Booking */}
      <div className="container my-5">
        <div className="row">
          {/* Tour Description */}
          <div className="col-lg-8">
            <h4 className="fw-bold">Tour Dates</h4>
            <hr />
            <table className="table table-bordered text-center">
              <thead>
                <tr>
                  <th>Tour Start Date</th>
                  <th>Tour End Date</th>
                  <th>Last Booking Date</th>
                </tr>
              </thead>
              <tbody className="fw-bold">
                <tr>
                  <td>2025/05/13</td>
                  <td>2025/05/15</td>
                  <td className="text-danger">2025/05/03</td>
                </tr>
              </tbody>
            </table>

            <h4 className="fw-bold mt-4">Tour Description</h4>
            <hr />
            <p>
              Full tour description: Includes city tour, tango show, local food tasting, and cultural experiences.
            </p>
          </div>

          {/* Booking Card */}
          <div className="col-lg-4">
            <h4 className="fw-bold">Book Now</h4>
            <hr />
            <p className="fw-bold">Price (per Person)</p>
            <h2>${pricePerPerson}</h2>
            <hr />
            <p className="fw-bold">Total Persons</p>
            <select className="form-select mb-3 w-50" value={persons} onChange={handleChange}>
              {[...Array(20)].map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
            <p className="fw-bold">Total Price</p>
            <h2>${totalPrice}</h2>
            <p className="text-danger mt-2">You cannot book your seat. Date is over.</p>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="container my-5">
        <h4 className="fw-bold mb-4">More Information</h4>
        <div className="row g-3">
          {Object.keys(tabContents).map((key) => (
            <div className="col-md-4" key={key}>
              <div
                className={`card shadow-sm h-100 cursor-pointer ${activeTab === Number(key) ? "border-primary" : ""}`}
                onClick={() => setActiveTab(Number(key))}
              >
                <div className="card-body d-flex flex-column justify-content-between">
                  <h5 className={`fw-bold ${activeTab === Number(key) ? "text-primary" : "text-dark"}`}>
                    {tabContents[key].title}
                  </h5>
                  <p className="text-truncate">
                    {Array.isArray(tabContents[key].content)
                      ? tabContents[key].content.join(", ").slice(0, 80)
                      : tabContents[key].content.slice(0, 80)}
                    ...
                  </p>
                  <button
                    className={`btn mt-2 ${activeTab === Number(key) ? "btn-primary" : "btn-outline-primary"}`}
                  >
                    {activeTab === Number(key) ? "Open" : "View More"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Active Tab Content */}
        <div
          className="mt-4 p-4"
          style={{
            minHeight: "300px",
            backgroundColor: "#ffffff",
            color: "#000000",
            borderRadius: "8px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            transition: "all 0.3s ease"
            // border: "1px solid red" // <-- Uncomment for debugging
          }}
        >
          {/* Photos */}
          {currentTab.type === "photos" && (
            <div style={{ display: "flex", gap: "20px", overflowX: "auto", paddingBottom: "10px" }}>
              {currentTab.content.map((item, i) => (
                <div
                  key={i}
                  style={{
                    minWidth: "250px",
                    height: "250px",
                    flex: "0 0 auto",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center"
                  }}
                >
                  <img
                    src={i === 0 ? img1 : i === 1 ? img2 : img3}
                    alt={item}
                    style={{
                      width: "250px",
                      height: "250px",
                      objectFit: "cover",
                      borderRadius: "10px"
                    }}
                  />
                  <p className="text-center mt-2">{item}</p>
                </div>
              ))}
            </div>
          )}

          {/* Videos */}
          {currentTab.type === "videos" && (
            <div style={{ display: "flex", gap: "20px", overflowX: "auto", paddingBottom: "10px" }}>
              {currentTab.content.map((url, index) => (
                <div key={index} style={{ minWidth: "400px", height: "225px", flex: "0 0 auto" }}>
                  <iframe
                    width="100%"
                    height="100%"
                    src={url}
                    title={`Video ${index + 1}`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{ borderRadius: "10px" }}
                  ></iframe>
                </div>
              ))}
            </div>
          )}

          {/* Text Content */}
          {currentTab.type === "text" && (
            <p style={{ fontSize: "1.1rem", color: "#000" }}>{currentTab.content}</p>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Buenos_3;
