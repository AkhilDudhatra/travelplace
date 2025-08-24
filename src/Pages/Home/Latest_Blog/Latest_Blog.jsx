import React, { useState } from "react";
import { Link } from "react-router-dom"; 
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import "../Latest_Blog/Latest_Blog.css";

import image1 from "../../../assets/blog-1.jpg";
import image2 from "../../../assets/blog-2.jpg";
import image3 from "../../../assets/blog-3.jpg";
import image4 from "../../../assets/blog-4.jpg";
import image5 from "../../../assets/blog-5.jpg";
import image6 from "../../../assets/blog-6.jpg";

const FullWidthCardsWithButton = () => {
  const [liked, setLiked] = useState({}); 

  const toggleLike = (index) => {
    setLiked((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const cardsData = [
    { image: image1, title: "Insolens mea at vitae aliquip qui eu", desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.", link: "/blog_6", category: "Travel" },
    { image: image2, title: "Mutat torquatos nec per adhuc causae", desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.", link: "/blog_5", category: "Adventure" },
    { image: image3, title: "Cum at salutandi persecuti pro id", desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.", link: "/blog_4", category: "Lifestyle" },
    { image: image4, title: "Libris impetus molestiae te eu ius", desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.", link: "/blog_3", category: "Food" },
    { image: image5, title: "Eu paulo lucilius adipisci duo eam", desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.", link: "/blog_2", category: "Health" },
    { image: image6, title: "Debitis consequuntur sea eu ex agam", desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.", link: "/blog_1", category: "Nature" }
  ];

  const responsive = {
    desktop: { breakpoint: { max: 3000, min: 1024 }, items: 3 },
    tablet: { breakpoint: { max: 1024, min: 464 }, items: 2 },
    mobile: { breakpoint: { max: 464, min: 0 }, items: 1 },
  };

  return (
    <div className="bg-light py-5">
      <div className="container text-center">
        <h1 className="fw-bold">Latest Blog</h1>
        <p className="text-muted">See all the latest blog about our activity from here</p>
      </div>

      <div className="container mt-5">
        <Carousel
          responsive={responsive}
          infinite={true}
          autoPlay={true}
          autoPlaySpeed={3000}
          pauseOnHover={true}
          keyBoardControl={true}
          transitionDuration={600}
          containerClass="carousel-container"
          removeArrowOnDeviceType={["tablet", "mobile"]}
        >
          {cardsData.map((card, index) => (
            <div key={index} className="card blog-card shadow-sm border-0 mx-2 h-100 custom-card">
              <div className="position-relative">
                <img 
                  src={card.image} 
                  alt={card.title} 
                  className="card-img-top" 
                  style={{ height: "250px", objectFit: "cover", borderRadius: "10px" }} 
                />
                <span className="badge bg-primary position-absolute top-0 start-0 m-2">
                  {card.category}
                </span>
                {/* Like Button */}
                <button 
                  className="btn-like position-absolute top-0 end-0 m-2"
                  onClick={() => toggleLike(index)}
                >
                  {liked[index] ? "💖" : "🤍"}
                </button>
              </div>

              {/* Card Body with Flexbox so button aligns bottom */}
              <div className="card-body d-flex flex-column text-center">
                <h5 className="card-title fw-bold">{card.title}</h5>
                <p className="card-text text-muted flex-grow-1" style={{ fontSize: "14px" }}>
                  {card.desc}
                </p>
                <div>
                  <Link to={card.link} className="btn btn-primary rounded-pill">
                    Read More <i className="fa-solid fa-circle-right ms-1"></i>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </Carousel>
      </div>
    </div>
  );
};

export default FullWidthCardsWithButton;
