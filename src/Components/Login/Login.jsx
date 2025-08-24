import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../../Components/Login/Login_Signup.css'
import bannerImg from '../../assets/banner_about.jpg'
import Footer from '../Footer/Footer';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Logging in with:', { email, password });
    };

    return (
        <>
            <div className="banner-container">
                <img src={bannerImg} alt="Banner" className="img-fluid banner-img" />
                <div className="banner-overlay"></div>
                <h1 className="banner-text">Traveller Login</h1>
            </div>
            <div className="container d-flex justify-content-center align-items-center login-containe">
                <div className="card p-5 login-card mt-5">
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label fw-bold">Email Address</label>
                            <input
                                type="email"
                                className="form-control"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label fw-bold">Password</label>
                            <input
                                type="password"
                                className="form-control"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <button type="submit" className="LoginBtn btn-primary px-4">Login</button>
                            <Link to="#">Forget Password</Link>
                        </div>

                        <div className="text-start">
                            <p className="mt-3">
                                <Link to="/registration" className="text-primary">New User? Make registration </Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
                <Footer/>
        </>
    );
};

export default Login;
