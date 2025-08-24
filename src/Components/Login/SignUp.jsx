import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';
import bannerImg from '../../assets/banner_about.jpg'
import Footer from '../Footer/Footer';


const Registration = () => {
    return (
        <>
            <div className="banner-container">
                <img src={bannerImg} alt="Banner" className="img-fluid banner-img" />
                <div className="banner-overlay"></div>
                <h1 className="banner-text">Traveller Registration</h1>
            </div>
            <div className="container mt-5" style={{ maxWidth: '500px' }}>
                <form>
                    <div className="mb-3 mt-5">
                        <label className="form-label">Name </label>
                        <input type="text" className="form-control" />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Email Address </label>
                        <input type="email" className="form-control" />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Password </label>
                        <input type="password" className="form-control" />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Confirm Password </label>
                        <input type="password" className="form-control" />
                    </div>
                    <button type="submit" className="LoginBtn btn-primary mb-3">Make Registration</button>
                    <div className="text-start mb-5">
                        <Link to="/login">Existing User? Go to Login Page</Link>
                    </div>
                </form>
            </div>
            <Footer />
        </>
    );
};

export default Registration;
