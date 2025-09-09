import React from 'react';
import Marquee from "react-fast-marquee";


const brandLogo = [
    'airbnb.png', 'google.png', 'netflix.png', 'slack.png', 'uber.png'
]

const BrandLogo = () => {
    return (
        <div className='container mx-auto overflow-x-auto my-10 pb-20'>
            <Marquee>

                <div className='flex gap-10 lg:gap-20 justify-center '>
                    {
                        brandLogo.map(x => (



                            <img key={x} src={require('../../../images/logos/' + x)} alt="" className='object-contain h-5  lg:h-[50px]' />
                        ))
                    }
                </div>
            </Marquee>

        </div>
    );
};

export default BrandLogo;