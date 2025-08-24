import React from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import "bootstrap/dist/css/bootstrap.min.css";
import Carousell from "./Carousel/Carousell";
import Our_Services from "../../Pages/Home/our_services/Our_Services";
import Featured_packages from "../../Pages/Home/featured_packages/Featured_packages";
import Destination from "../../Pages/Home/Destination/Destination";
import Team_Members from "../../Pages/Home/Team_Members/Team_Members";
import Latest_blog from "../../Pages/Home/Latest_Blog/Latest_Blog";
import Our_Client from "../../Pages/Home/Our_Client/Our_Client";
import Weather from "../../Pages/Home/Weather/Weather";
import Footer from "../Footer/Footer";

const Home = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  const Section = ({ children }) => {
    const controls = useAnimation();
    const [ref, inView] = useInView({
      triggerOnce: true,  // Animate only once when component is in view
      threshold: 0.2,     // Trigger animation when 20% of the component is visible
    });

    if (inView) {
      controls.start("visible");
    }

    return (
      <motion.div
        ref={ref}
        initial="hidden"
        animate={controls}
        variants={fadeInUp}
      >
        {children}
      </motion.div>
    );
  };

  return (
    <div>
      <Section><Carousell /></Section>
      <Section><Our_Services /></Section>
      <Section><Featured_packages /></Section>
      <Section><Destination /></Section>
      <Section><Weather /></Section>
      <Section><Team_Members /></Section>
      <Section><Latest_blog /></Section>
      <Section><Our_Client/></Section>
      <Footer/>
    </div>
  );
};

export default Home;

