import React from "react";
import { Link } from "react-router-dom"; // ✅ Import Link
import "../../Components/Blog/Blog.css";
import bannerImg from "../../assets/banner_about.jpg";

import image1 from "../../../src/assets/blog-1.jpg";
import image2 from "../../../src/assets/blog-2.jpg";
import image3 from "../../../src/assets/blog-3.jpg";
import image4 from "../../../src/assets/blog-4.jpg";
import image5 from "../../../src/assets/blog-5.jpg";
import image6 from "../../../src/assets/blog-6.jpg";
import Footer from "../Footer/Footer";

const FullWidthCardsWithButton = () => {
  const cardsData = [
    {
      image: image1,
      title: " Debitis consequuntur sea eu ex agam",
      desc: "Lorem ipsum dolor sit amet...",
      route: "/blog_1",
    },
    {
      image: image2,
      title: " Eu paulo lucilius adipisci duo eam",
      desc: "Lorem ipsum dolor sit amet...",
      route: "/blog_2",
    },
    {
      image: image3,
      title: " Libris impetus molestiae te eu ius",
      desc: "Lorem ipsum dolor sit amet...",
      route: "/blog_3",
    },
    {
      image: image4,
      title: "Cum at salutandi persecuti pro id",
      desc: "Lorem ipsum dolor sit amet...",
      route: "/blog_4",
    },
    {
      image: image5,
      title: "Mutat torquatos nec per adhuc causae",
      desc: "Lorem ipsum dolor sit amet...",
      route: "/blog_5",
    },
    {
      image: image6,
      title: "Insolens mea at vitae aliquip qui eu",
      desc: "Lorem ipsum dolor sit amet...",
      route: "/blog_6",
    },
  ];

  return (
    <>
      {/* Banner Section */}
      <div className="banner-container">
        <img src={bannerImg} alt="Banner" className="img-fluid banner-img" />
        <div className="banner-overlay"></div>
        <h1 className="banner-text">Blog</h1>
      </div>

      <div style={{ backgroundColor: "#F6F6F6", padding: "50px 0" }}>
        <div className="container text-center mt-5">
          <h1 className="fw-bold">Latest Blog</h1>
          <p>See all the latest blog about our activity from here</p>
        </div>

        <div className="container mt-5">
          <div className="row">
            {cardsData.map((card, index) => (
              <div className="col-md-4 mb-4" key={index}>
                <div className="card-wrapper bg-white shadow-sm h-100 d-flex flex-column">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-100"
                    style={{ height: "220px", objectFit: "cover" }}
                  />
                  <div className="p-3 d-flex flex-column justify-content-between flex-grow-1">
                    <div>
                      <h5 className="fw-bold">{card.title}</h5>
                      <p>{card.desc}</p>
                    </div>
                    {/* ✅ Link replaces the button here */}
                    <Link
                      to={card.route}
                      className="read-more-button rounded-pill mt-auto d-inline-block text-decoration-none text-center"
                    >
                      Read More <i className="fa-solid fa-circle-right ms-1"></i>
                    </Link>
                  </div>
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

export default FullWidthCardsWithButton;
