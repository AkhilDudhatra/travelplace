import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaHeart } from "react-icons/fa";
import "./Team_Members.css";

import image1 from "../../../assets/team-member-1.jpg";
import image2 from "../../../assets/team-member-2.jpg";
import image3 from "../../../assets/team-member-3.jpg";
import image4 from "../../../assets/team-member-4.jpg";

const TeamMembers = () => {
  const [likes, setLikes] = useState([0, 0, 0, 0]);

  const members = [
    { name: "Robin Cook", role: "Marketing Officer", img: image1 },
    { name: "Bob Smith", role: "Founder", img: image2 },
    { name: "Patrick Henderson", role: "Chairman", img: image3 },
    { name: "Brent Grundy", role: "Executive Officer", img: image4 },
  ];

  const handleLike = (index) => {
    const newLikes = [...likes];
    newLikes[index] += 1;
    setLikes(newLikes);
  };

  return (
    <section className="team-section py-5 bg-light">
      <div className="container text-center mb-5">
        <h1 className="fw-bold text-dark">Meet Our Team</h1>
        <p className="text-muted">Our experts are always ready to help you</p>
      </div>

      <div className="container">
        <div className="row g-4">
          {members.map((member, index) => (
            <div className="col-12 col-sm-6 col-lg-3" key={index}>
              <div className="card team-card shadow-lg h-100">
                <div className="position-relative">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="card-img-top team-img"
                  />
                  <div className="overlay d-flex justify-content-center align-items-center">
                    <div className="social-icons">
                      <a href="#"><FaFacebookF /></a>
                      <a href="#"><FaTwitter /></a>
                      <a href="#"><FaLinkedinIn /></a>
                    </div>
                  </div>
                </div>
                <div className="card-body text-center d-flex flex-column">
                  <h5 className="fw-bold">{member.name}</h5>
                  <p className="text-muted small mb-3">{member.role}</p>

                  {/* Read More + Like aligned bottom */}
                  <div className="mt-auto">
                    <button className="btn btn-outline-primary btn-sm w-100 mb-2">
                      Read More
                    </button>
                    <button
                      className="btn btn-outline-danger btn-sm w-100"
                      onClick={() => handleLike(index)}
                    >
                      <FaHeart className="me-2" />
                      {likes[index]} Likes
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamMembers;
