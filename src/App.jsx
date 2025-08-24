import "./App.css";
import { Routes, Route } from "react-router-dom";
import { BrowserRouter } from "react-router-dom";
import Navbar from "./Components/Navbar/Navbar";
import Home from "./Components/Home/Home";
import Services from "./Components/Services/Services";
import Destination from "./Components/Destination/Destination";
import Packages from "./Components/Packages/Packages";
import Contact from "./Components/Contact/Contact";
// import Pages from "./Components/Pages/Pages";
import Blog from "./Components/Blog/Blog";
import International_tour from "./Pages/Home/our_services/International_tour";
import Adventure_tour from "./Pages/Home/our_services/Adventure_tour";
import Business_tour from "./Pages/Home/our_services/Business_tour";
import Domestic_tour from "./Pages/Home/our_services/Domestic_tour";
import Medical_tour from "./Pages/Home/our_services/Medical_tour";
import Religious_tour from "./Pages/Home/our_services/Religious_tour";

import Login from "./Components/Login/Login";
import SignUp from "./Components/Login/SignUp";

import AboutUs from "./Components/Pages/AboutUs";
import OurTeam from "./Components/Pages/OurTeam";
import Testimonial from "./Components/Pages/Testimonial";
import Faq from "./Components/Pages/Faq";
import Dynamic1 from "./Components/Pages/Dynamic1";
import Dynamic2 from "./Components/Pages/Dynamic2";

import Bangkok from "./Pages/Destination/Bangkok";
import Greenville from "./Pages/Destination/Greenville";
import Buenos from "./Pages/Destination/Buenos";
import Los_Cabos from "./Pages/Destination/Los_Cabos";
import Marrakesh from "./Pages/Destination/Marrakesh";
import Salinaa from "./Pages/Destination/Salinaa";

import Buenos_3 from "./Pages/Packages/Buenos_3";
import Buenos_7 from './Pages/Packages/Buenos_7';
import Buenos_12 from './Pages/Packages/Buenos_12';
import Bangkok_3 from './Pages/Packages/Bangkok_3'
import Bangkok_5 from './Pages/Packages/Bangkok_5'
import Bangkok_8 from './Pages/Packages/Bangkok_8'

import Blog_1 from "./Pages/Blog/Blog_1";
import Blog_2 from "./Pages/Blog/Blog_2";
import Blog_3 from "./Pages/Blog/Blog_3";
import Blog_4 from "./Pages/Blog/BLog_4";
import Blog_5 from "./Pages/Blog/Blog_5";
import Blog_6 from "./Pages/Blog/Blog_6";

import ScrollToTop from "./ScrollToTop";

// import Tour from "./Components/Services/Tour";

function App() {
        return (
                <>
                        <ScrollToTop />
                        <Navbar />
                        <Routes>
                                <Route path="/" element={<Home />} />

                                {/* TOUR */}
                                <Route path="/international-tour" element={<International_tour />} />
                                <Route path="/adventure-tour" element={<Adventure_tour />} />
                                <Route path="/business-tour" element={<Business_tour />} />
                                <Route path="/domestic-tour" element={<Domestic_tour />} />
                                <Route path="/medical-tour" element={<Medical_tour />} />
                                <Route path="/religious-tour" element={<Religious_tour />} />

                                {/* PAGES */}
                                {/* <Route path="/tour" element={<Tour/>}/> */}
                                <Route path="/services" element={<Services />} />
                                <Route path="/destination" element={<Destination />} />
                                <Route path="/packages" element={<Packages />} />
                                {/* <Route path="/pages" element={<Pages />} /> */}
                                <Route path="/blog" element={<Blog />} />
                                <Route path="/contact" element={<Contact />} />

                                {/* LOGIN_SIGNUP */}
                                <Route path="/login" element={<Login />} />
                                <Route path="/registration" element={<SignUp />} />

                                {/* pages*/}
                                <Route path="about" element={<AboutUs />} />
                                <Route path="ourteam" element={<OurTeam />} />
                                <Route path="testimonial" element={<Testimonial />} />
                                <Route path="faq" element={<Faq />} />
                                <Route path="dynamicpage1" element={<Dynamic1 />} />
                                <Route path="dynamicpage2" element={<Dynamic2 />} />

                                {/* DESTINATIONS */}
                                <Route path="/Bangkok, Thailand" element={<Bangkok />} />
                                <Route path="/Greenville, South Carolina" element={<Greenville />} />
                                <Route path="/Buenos Aires, Argentina" element={<Buenos />} />
                                <Route path="/Los Cabos, Mexico" element={<Los_Cabos />} />
                                <Route path="/Marrakesh, Morocco" element={<Marrakesh />} />
                                <Route path="/Salina Island, Italy" element={<Salinaa />} />

                                {/* packages */}
                                <Route path="/buenos_3" element={<Buenos_3 />} />
                                <Route path="/buenos_7" element={<Buenos_7 />} />
                                <Route path="/buenos_12" element={<Buenos_12 />} />
                                <Route path="/bangkok_3" element={<Bangkok_3 />} />
                                <Route path="/bangkok_5" element={<Bangkok_5 />} />
                                <Route path="/bangkok_8" element={<Bangkok_8 />} />

                                {/* blogs  */}
                                <Route path="/blog_1" element={<Blog_1 />} />
                                <Route path="/blog_2" element={<Blog_2 />} />
                                <Route path="/blog_3" element={<Blog_3 />} />
                                <Route path="/blog_4" element={<Blog_4 />} />
                                <Route path="/blog_5" element={<Blog_5 />} />
                                <Route path="/blog_6" element={<Blog_6 />} />
                        </Routes>
                </>
        );
}

export default App;
