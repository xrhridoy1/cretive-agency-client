import React from 'react';
import Header from '../Header/Header';
import BrandLogo from '../BrandLogo/BrandLogo';
import Services from '../Services/Services';
import CarouselSection from '../Carousel/CarouselSection';
import FeedBack from '../FeedBack/FeedBack';
import Footer from '../../GlobalComponents/Footer/Footer';

const Home = () => {
    return (
        <div className='font-poppins'>
            <Header />
            <BrandLogo />
            <Services />
            <CarouselSection />
            <FeedBack />
            <Footer />
        </div>
    );
};

export default Home;