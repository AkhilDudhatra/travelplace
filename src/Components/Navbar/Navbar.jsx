import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";
import "../Navbar/Navbar.css";

const Navbar = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isDarkMode, setDarkMode] = useState(false);

  const handleNavItemClick = () => {
    setSidebarOpen(false);
  };

  // Load saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
      document.body.classList.add("dark-theme");
    }
  }, []);

  // Toggle Theme
  const toggleTheme = () => {
    setDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.body.classList.add("dark-theme");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark-theme");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <>
      <div className="p-0 sticky-nav">
        <div className="sticky-wrapper">
          {/* Top Info Bar */}
          <div className="navline-top bg-dark text-light py-2">
            <div className="container">
              <div className="row align-items-center">
                <div className="col-12 col-md-6 text-center text-md-start mb-2 mb-md-0">
                  <div className="navbar-top-left">
                    <i className="fa-solid fa-phone-flip me-1"></i>111-222-3456
                    <span className="ms-3">
                      <i className="fa-solid fa-envelope me-1"></i>info@yourwebsite.com
                    </span>
                  </div>
                </div>
                <div className="col-12 col-md-6 text-center text-md-end">
                  <div className="navbar-top-right">
                    <Link to="/registration" onClick={handleNavItemClick} className="nav-link-custom me-3 d-inline-block">
                      <i className="fa-solid fa-user-plus me-1"></i>Registration
                    </Link>
                    <Link to="/login" onClick={handleNavItemClick} className="nav-link-custom d-inline-block">
                      <i className="fa-solid fa-lock me-1"></i>Login
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Sticky Navbar */}
          <nav className="navbar navbar-expand-lg navbar-light bg-light p-0 main-sticky-nav">
            <div className="container d-flex justify-content-between align-items-center">
              <Link to="/">
                <img src={logo} height={80} width={180} alt="logo" />
              </Link>

              <button className="navbar-toggler d-lg-none" onClick={() => setSidebarOpen(true)}>
                <span className="navbar-toggler-icon"></span>
              </button>

              <div className="d-none d-lg-flex align-items-center gap-4">
                <ul className="navbar-nav m-auto mb-2 mb-lg-0 custom-navbar fs-5 d-flex align-items-center gap-4">
                  <li><Link to="/" onClick={handleNavItemClick}>Home</Link></li>
                  <li><Link to="/services" onClick={handleNavItemClick}>Services</Link></li>
                  <li><Link to="/destination" onClick={handleNavItemClick}>Destination</Link></li>
                  <li><Link to="/packages" onClick={handleNavItemClick}>Packages</Link></li>
                  <li className="nav-item dropdown">
                    Pages <i className="fa-solid fa-angle-down ms-1"></i>
                    <ul className="dropdown-menu custom-dropdown">
                      <li><Link to="/about" className="dropdown-item" onClick={handleNavItemClick}>About Us</Link></li>
                      <li><Link to="/ourteam" className="dropdown-item" onClick={handleNavItemClick}>Our Team</Link></li>
                      <li><Link to="/testimonial" className="dropdown-item" onClick={handleNavItemClick}>Testimonial</Link></li>
                      <li><Link to="/faq" className="dropdown-item" onClick={handleNavItemClick}>FAQ</Link></li>
                      <li><Link to="/dynamicpage1" className="dropdown-item" onClick={handleNavItemClick}>Dynamic Page 1</Link></li>
                      <li><Link to="/dynamicpage2" className="dropdown-item" onClick={handleNavItemClick}>Dynamic Page 2</Link></li>
                    </ul>
                  </li>
                  <li><Link to="/blog" onClick={handleNavItemClick}>Blog</Link></li>
                  <li><Link to="/contact" onClick={handleNavItemClick}>Contact</Link></li>
                </ul>

                {/* 🌙 Theme Toggle Button */}
                <button className="theme-toggle-btn ms-3" onClick={toggleTheme}>
                  {isDarkMode ? (
                    <i className="fa-solid fa-sun"></i>
                  ) : (
                    <i className="fa-solid fa-moon"></i>
                  )}
                </button>
              </div>
            </div>
          </nav>
        </div>

        {/* Offcanvas Backdrop */}
        {isSidebarOpen && <div className="custom-backdrop" onClick={() => setSidebarOpen(false)}></div>}

        {/* Sidebar */}
        <div className={`custom-sidebar ${isSidebarOpen ? "open" : ""}`}>
          <div className="sidebar-header d-flex justify-content-between align-items-center p-3 border-bottom bg-dark">
            <h5 className="mb-0 text-white">Menu</h5>
            <button className="btn-close btn-close-white" aria-label="Close" onClick={() => setSidebarOpen(false)}></button>
          </div>
          <ul className="sidebar-links fs-5 list-unstyled p-3 bg-dark text-white">
            <li><Link to="/" onClick={handleNavItemClick}>Home</Link></li>
            <li><Link to="/services" onClick={handleNavItemClick}>Services</Link></li>
            <li><Link to="/destination" onClick={handleNavItemClick}>Destination</Link></li>
            <li><Link to="/packages" onClick={handleNavItemClick}>Packages</Link></li>
            <li><Link to="/about" onClick={handleNavItemClick}>About Us</Link></li>
            <li><Link to="/ourteam" onClick={handleNavItemClick}>Our Team</Link></li>
            <li><Link to="/testimonial" onClick={handleNavItemClick}>Testimonial</Link></li>
            <li><Link to="/faq" onClick={handleNavItemClick}>FAQ</Link></li>
            <li><Link to="/dynamicpage1" onClick={handleNavItemClick}>Dynamic Page 1</Link></li>
            <li><Link to="/dynamicpage2" onClick={handleNavItemClick}>Dynamic Page 2</Link></li>
            <li><Link to="/blog" onClick={handleNavItemClick}>Blog</Link></li>
            <li><Link to="/contact" onClick={handleNavItemClick}>Contact</Link></li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Navbar;
