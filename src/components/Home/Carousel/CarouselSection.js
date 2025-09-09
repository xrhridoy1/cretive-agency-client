import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';

import Carousel1 from "../../../images/carousel-1.png";
import Carousel2 from "../../../images/carousel-2.png";
import Carousel3 from "../../../images/carousel-3.png";
import Carousel4 from "../../../images/carousel-4.png";
import Carousel5 from "../../../images/carousel-5.png";

const carouselImage = [
    Carousel1,
    Carousel2,
    Carousel3,
    Carousel4,
    Carousel5,
];

const responsive = {
    superLargeDesktop: {
        breakpoint: { max: 4000, min: 3000 },
        items: 5
    },
    desktop: {
        breakpoint: { max: 3000, min: 1024 },
        items: 3
    },
    tablet: {
        breakpoint: { max: 1024, min: 464 },
        items: 2
    },
    mobile: {
        breakpoint: { max: 464, min: 0 },
        items: 1
    }
};

const CarouselSection = () => {


    return (
        <div className="bg-[#0f1436] my-20">
            <div className='text-xl lg:text-3xl font-semibold text-center pt-20' >
                <p className='text-slate-100'>Here are some of <span className='brand-green-text'> our works</span> </p>

            </div>
            <div className="container mx-auto py-20">
                <Carousel
                    swipeable={true}
                    draggable={true}
                    showDots={true}
                    responsive={responsive}
                    ssr={true}
                    infinite={true}
                    autoPlay={true}
                    autoPlaySpeed={3000}
                    keyBoardControl={true}
                    customTransition="transform 1000ms ease-in-out"
                    transitionDuration={1000}
                    containerClass="carousel-container"
                    dotListClass="custom-dot-list-style"
                    itemClass="px-4"

                >
                    {carouselImage.map((x) => (
                        <div key={x}>
                            <img
                                className="rounded-lg shadow-lg object-cover"
                                src={x}
                                alt=""
                                style={{ height: '500px', width: '500px' }}
                            />
                        </div>
                    ))}
                </Carousel>
            </div>
        </div>
    );
};

export default CarouselSection;
