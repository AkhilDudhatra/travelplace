import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom"; // Import Link from react-router-dom
import service1 from "../our_services/service-1.jpg";
import service2 from "../our_services/service-2.jpg";
import service3 from "../our_services/service-3.jpg";
import service4 from "../our_services/service-4.jpg";
import service5 from "../our_services/service-5.jpg";
import service6 from "../our_services/service-6.jpg";

const cards = [
  { title: "INTERNATIONAL TOUR", text: "Explore the world with us.", img: service1, icon: "fa-solid fa-globe", path: "/international-tour" },
  { title: "ADVENTURE TOUR", text: "Experience thrilling adventures.", img: service2, icon: "fa-brands fa-superpowers", path: "/adventure-tour" },
  { title: "BUSINESS TOUR", text: "Professional business trips.", img: service3, icon: "fa-solid fa-handshake", path: "/business-tour" },
  { title: "DOMESTIC TOUR", text: "Discover local beauty.", img: service4, icon: "fa-solid fa-anchor", path: "/domestic-tour" },
  { title: "MEDICAL TOUR", text: "Health and wellness journeys.", img: service5, icon: "fa-solid fa-briefcase-medical", path: "/medical-tour" },
  { title: "RELIGIOUS TOUR", text: "Spiritual experiences.", img: service6, icon: "fa-solid fa-atom", path: "/religious-tour" },
];

const TransparentCards = () => {
  return (
    <>
      <div className="container text-center mt-5">
        <div>
          <h1 className="fw-bold">Our Services</h1>
          <p>Our team always provides quality services to our valuable clients</p>
        </div>
      </div>
      <Container className="mt-5">
        <Row>
          {cards.map((card, index) => (
            <Col md={4} lg={4} className="mb-4" key={index}> {/* Changed to 4 for 3 columns */}
              <Link to={card.path} style={{ textDecoration: "none" }}>
                <Card
                  className="custom-card text-white"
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
    </>
  );
};

export default TransparentCards;
