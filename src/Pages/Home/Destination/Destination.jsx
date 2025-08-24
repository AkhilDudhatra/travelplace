import React from "react";
import { Link } from "react-router-dom"; 
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import "../Latest_Blog/Latest_Blog.css";

// Import images
import image1 from "../../../assets/blog-1.jpg";
import image2 from "../../../assets/blog-2.jpg";
import image3 from "../../../assets/blog-3.jpg";
import image4 from "../../../assets/blog-4.jpg";
import image5 from "../../../assets/blog-5.jpg";
import image6 from "../../../assets/blog-6.jpg";

const FullWidthCardsWithButton = () => {
  const cardsData = [
    { image: image1, title: "Insolens mea at vitae aliquip qui eu", desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa ea blanditiis optio aliquam dolorum excepturi consequuntur facere obcaecati. Adipisci, harum", link: "/blog_6" },
    { image: image2, title: "Mutat torquatos nec per adhuc causae", desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa ea blanditiis optio aliquam dolorum excepturi consequuntur facere obcaecati. Adipisci, harum", link: "/blog_5" },
    { image: image3, title: "Cum at salutandi persecuti pro id", desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa ea blanditiis optio aliquam dolorum excepturi consequuntur facere obcaecati. Adipisci, harum", link: "/blog_4" },
    { image: image4, title: "Libris impetus molestiae te eu ius", desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa ea blanditiis optio aliquam dolorum excepturi consequuntur facere obcaecati. Adipisci, harum", link: "/blog_3" },
    { image: image5, title: "Eu paulo lucilius adipisci duo eam", desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa ea blanditiis optio aliquam dolorum excepturi consequuntur facere obcaecati. Adipisci, harum", link: "/blog_2" },
    { image: image6, title: "Debitis consequuntur sea eu ex agam", desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa ea blanditiis optio aliquam dolorum excepturi consequuntur facere obcaecati. Adipisci, harum", link: "/blog_1" }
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
          autoPlay={false}
          keyBoardControl={true}
          transitionDuration={600}
          containerClass="carousel-container"
          removeArrowOnDeviceType={["tablet", "mobile"]}
          slidesToSlide={1}
        >
          {cardsData.map((card, index) => (
            <div key={index} className="card blog-card shadow-sm border-0 mx-2 h-100">
              <Link to={card.link} className="text-decoration-none text-dark">
                <img 
                  src={card.image} 
                  alt={card.title} 
                  className="card-img-top blog-img" 
                />
                <div className="card-body text-start">
                  <h5 className="card-title fw-bold">{card.title}</h5>
                  <p className="card-text text-muted text-truncate" style={{ maxHeight: "60px" }}>
                    {card.desc}
                  </p>
                  <button className="btn btn-primary rounded-pill">
                    Read More <i className="fa-solid fa-circle-right ms-1"></i>
                  </button>
                </div>
              </Link>
            </div>
          ))}
        </Carousel>
      </div>
    </div>
  );
};

export default FullWidthCardsWithButton;
