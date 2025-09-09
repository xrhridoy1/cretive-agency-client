import React from 'react';
import headerImage from '../../../images/logos/Frame.png';
import './Header.css';

const Header = () => {
    return (
        <div className='header-bg'>
            <div className='container mx-auto pt-20'>
                <div className='grid grid-cols-1 lg:grid-cols-2 gap-4 lg:pb-60 pb-20'>

                    <div className='flex  flex-col justify-center w-full lg:w-[80%] items-baseline gap-5 p-5' >
                        <strong className='text-3xl main-text-color lg:text-6xl '>Let’s Grow Your <br />
                            Brand To The <br />
                            Next Level
                        </strong>

                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque, nisi. Lorem five soon dolor sit amet consectetur adipisicing elit. Fugiat, consequatur?
                            Lorem, psum dolor sit amet consectetur adipisicing
                        </p>

                        <button className='main-button'>Hire us</button>
                    </div>
                    <div className='px-1'>
                        <img src={headerImage} style={{ height: '422px', width: "624px" }} className='object-cover' alt="" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Header;