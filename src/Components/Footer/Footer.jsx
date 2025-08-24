import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "../Footer/Footer.css";

const Footer = () => {
  const columns = [
    {
      title: "Featured Packages",
      description: [
        { label: "3 days in Buenos Aires", path: "/buenos_3" },
        { label: "7 days in Buenos Aires", path: "/buenos_7" },
        { label: "3 days in Bangkok", path: "/bangkok_3" },
        { label: "5 days in Bangkok", path: "/bangkok_5" },
      ]
    },
    {
      title: "Latest Packages",
      description: [
        { label: "8 days in Bangkok", path: "/bangkok_8" },
        { label: "5 days in Bangkok", path: "/bangkok_5" },
        { label: "3 days in Bangkok", path: "/bangkok_3" },
        { label: "12 days in Buenos Aires", path: "/buenos_12" },
        { label: "7 days in Buenos Aires", path: "/buenos_7" },
      ]
    },
    {
      title: "Recent News",
      description: [
        { label: "Debitis consequuntur sea eu ex agam", path: "/blog_1" },
        { label: "Eu paulo lucilius adipisci duo eam", path: "/blog_2" },
        { label: "Libris impetus molestiae te eu ius", path: "/blog_3" },
        { label: "Cum at salutandi persecuti pro id", path: "/blog_4" },
        { label: "Mutat torquatos nec per adhuc causae", path: "/blog_5" },
      ]
    },
    {
      title: "Address",
      description: [
        { label: "34, Edd Lane, NYC, 22335" },
        { label: "111-222-3333" },
        { label: "contact@yourwebsite.com" }
      ]
    }
  ];

  return (
    <footer className="py-10 mt-5 footerBg">
      <div className="container mx-auto px-0 row">
        {columns.map((col, index) => (
          <motion.div
            key={index}
            className="col-lg-3 col-md-6 mb-4 mt-5"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h3 className="text-xl font-bold mb-4 text-light">{col.title}</h3>
            <ul className="list-unstyled text-light">
              {col.description.map((item, i) => (
                <li key={i} className="mb-2">
                  {item.path ? (
                    <Link to={item.path} className="footer-link">
                      <i className="fa-solid fa-circle-arrow-right me-2"></i>{item.label}
                    </Link>
                  ) : (
                    item.label
                  )}
                </li>
              ))}
            </ul>

            {index === 3 && (
              <div className="footer-icons mt-4">
                <a href="#" className="footer-icon"><i className="fab fa-facebook-f"></i></a>
                <a href="#" className="footer-icon"><i className="fab fa-twitter"></i></a>
                <a href="#" className="footer-icon"><i className="fab fa-instagram"></i></a>
                <a href="#" className="footer-icon"><i className="fab fa-linkedin-in"></i></a>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </footer>
  );
};

export default Footer;
