import React from 'react';
import Footer from '../Footer/Footer';
import bannerImg from '../../assets/banner_about.jpg';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import '../../Components/Services/Services.css'

// Service images
import service1 from '../../assets/service-1.jpg';
import service2 from '../../assets/service-2.jpg';
import service3 from '../../assets/service-3.jpg';
import service4 from '../../assets/service-4.jpg';
import service5 from '../../assets/service-5.jpg';
import service6 from '../../assets/service-6.jpg';

const cards = [
  {
    title: "INTERNATIONAL TOUR",
    text: "Explore the world with us.",
    img: service1,
    icon: "fa-solid fa-globe",
    path: "/international-tour"
  },
  {
    title: "ADVENTURE TOUR",
    text: "Experience thrilling adventures.",
    img: service2,
    icon: "fa-brands fa-superpowers",
    path: "/adventure-tour"
  },
  {
    title: "BUSINESS TOUR",
    text: "Professional business trips.",
    img: service3,
    icon: "fa-solid fa-handshake",
    path: "/business-tour"
  },
  {
    title: "DOMESTIC TOUR",
    text: "Discover local beauty.",
    img: service4,
    icon: "fa-solid fa-anchor",
    path: "/domestic-tour"
  },
  {
    title: "MEDICAL TOUR",
    text: "Health and wellness journeys.",
    img: service5,
    icon: "fa-solid fa-briefcase-medical",
    path: "/medical-tour"
  },
  {
    title: "RELIGIOUS TOUR",
    text: "Spiritual experiences.",
    img: service6,
    icon: "fa-solid fa-atom",
    path: "/religious-tour"
  },
];

const Services = () => {
  return (
    <>
      <div>
        {/* Banner */}
        <div className="banner-container">
          <img src={bannerImg} alt="Banner" className="img-fluid banner-img" />
          <div className="banner-overlay"></div>
          <h1 className="banner-text">Services</h1>
        </div>


        {/* Cards Grid */}
        <Container className="mt-5">
          <Row className='mt-5'>
            {cards.map((card, index) => (
              <Col md={4} lg={4} sm={12} className="mb-4" key={index}>
                <Link to={card.path} style={{ textDecoration: "none" }}>
                  <Card
                    className="custom-card text-white mt-5"
                    style={{
                      height: "250px",
                      position: "relative",
                      overflow: "hidden",
                      backgroundColor: "#3367C1",
                      borderRadius: "10px",
                    }}
                  >
                    <img
                      src={card.img}
                      alt={card.title}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        position: "absolute",
                        top: 0,
                        left: 0,
                        opacity: 0.5,
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        textAlign: "center",
                        padding: "10px",
                      }}
                    >
                      <div>
                        <i className={`${card.icon} fs-1`} style={{ marginBottom: "20px" }}></i>
                        <Card.Title style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
                          {card.title}
                        </Card.Title>
                        <Card.Text style={{ fontSize: "1rem" }}>{card.text}</Card.Text>
                      </div>
                    </div>
                  </Card>
                </Link>
              </Col>
            ))}
          </Row>
        </Container>
      </div>

      {/* Footer */}
      <Footer />
    </>
  );
};

export default Services;
