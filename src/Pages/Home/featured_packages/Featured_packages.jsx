import React from "react";
import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import package1 from '../featured_packages/package-photo-1.jpg'
import package2 from '../featured_packages/package-photo-2.jpg'
import package3 from '../featured_packages/package-photo-3.jpg'
import package4 from '../featured_packages/package-photo-4.jpg'
import '../featured_packages/Featured_packages.css';

const cards = [
  { 
    title: "3 days in Buenos Aires", 
    text: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Vel facere eius dolorem dolore velit quibusdam sequi provident facilis autem quaerat", 
    img: package4,
    path: "/Buenos_3" 
  },
  { 
    title: "7 days in Buenos Aires", 
    text: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Vel facere eius dolorem dolore velit quibusdam sequi provident facilis autem quaerat", 
    img: package3,
    path: "/Buenos_7" 
  },
  { 
    title: "3 days in Bangkok", 
    text: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Vel facere eius dolorem dolore velit quibusdam sequi provident facilis autem quaerat", 
    img: package2,
    path: "/bangkok_3" 
  },
  { 
    title: "5 days in Bangkok", 
    text: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Vel facere eius dolorem dolore velit quibusdam sequi provident facilis autem quaerat", 
    img: package1,
    path: "/bangkok_5" 
  },
];



const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 3,
    slidesToSlide: 1,
    partialVisibilityGutter: 20,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 2,
    slidesToSlide: 1,
    partialVisibilityGutter: 20,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
    slidesToSlide: 1,
  },
};

const TransparentCards = () => {
  return (
    <div style={{ backgroundColor: "#F6F6F6", padding: "40px 0"}} className="mt-5">
      <div className="container text-start">
        <div>
          <h1 className="text-center fw-bold">Featured packages</h1>
          <p className="text-center">All our featured tour packages are given below</p>
        </div>

        <Carousel
          responsive={responsive}
          infinite={false}
          autoPlay={false}
          keyBoardControl={true}
          containerClass="carousel-container"
          itemClass="px-3"
          removeArrowOnDeviceType={["tablet", "mobile"]}
        >
          {cards.map((card, index) => (
            <div key={index}>
              <Card
                className="text-white mt-4 mb-4"
                style={{
                  backgroundColor: "white",
                  overflow: "hidden",
                  padding: "10px",
                  border: "none",
                }}
              >
                <img
                  src={card.img}
                  alt={card.title}
                  className="card-img" /* Add the class here */
                  style={{
                    marginBottom: "10px",
                  }}
                />

                <Card.Body>
                  <Link
                    to={card.path}
                    style={{ textDecoration: "none" }}
                    className="card-title-link"
                  >
                    <Card.Title
                      style={{
                        fontSize: "1.2rem",
                        fontWeight: "bold",
                        cursor: "pointer",
                        transition: "color 0.3s"
                      }}
                      className="card-title featured-package-title"
                    >
                     <h4 className="fw-bold"> {card.title}</h4>
                    </Card.Title>
                  </Link>
                  <Card.Text style={{ fontSize: "1rem", color: "#666" }}>
                    {card.text}
                  </Card.Text>
                </Card.Body>
              </Card>
            </div>
          ))}
        </Carousel>
      </div>
    </div>
  );
};

export default TransparentCards;
