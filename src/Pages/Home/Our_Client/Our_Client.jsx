import React from "react";
import Carousel from "react-multi-carousel";
import '../Our_Client/Our_Client.css';

// Importing 7 images directly
import img1 from "../../../assets/client-1.png";
import img2 from "../../../assets/client-2.png";
import img3 from "../../../assets/client-3.png";
import img4 from "../../../assets/client-4.png";
import img5 from "../../../assets/client-5.png";
import img6 from "../../../assets/client-6.png";
import img7 from "../../../assets/client-7.png";

const ImageSlider = () => {
    const images = [img1, img2, img3, img4, img5, img6, img7];

    const responsive = {
        superLargeDesktop: { breakpoint: { max: 4000, min: 1024 }, items: 6 },
        desktop: { breakpoint: { max: 1024, min: 768 }, items: 6 },
        tablet: { breakpoint: { max: 768, min: 464 }, items: 4 },
        mobile: { breakpoint: { max: 464, min: 0 }, items: 2 },
    };

    return (

        <div>

            <div className="container text-center mt-5">
                <h1 className="text-center mt-5 fw-bold">Our Client</h1>
                <p>We have a lot of valuable clients throughout the whole world</p>
            </div>
            <Carousel
                responsive={responsive}
                swipeable={true}
                draggable={true}
                showDots={false}
                infinite={true}
                autoPlay={false}
                keyBoardControl={true}
                customTransition="transform 500ms ease"
                transitionDuration={500}
                containerClass="carousel-container"
                itemClass="carousel-item-padding-40-px"
                className="carousel"
            >
                {images.map((image, index) => (
                    <div key={index} className="mx-2 mt-5 mb-5"> {/* Added margin for spacing between images */}
                        <img
                            src={image}
                            alt={`Slide ${index}`}
                            className="w-[60px] h-[60px] object-cover rounded-xl"
                        />
                    </div>
                ))}
            </Carousel>
        </div>
    );
};

export default ImageSlider;
