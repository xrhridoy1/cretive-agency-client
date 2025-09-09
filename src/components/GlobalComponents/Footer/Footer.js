import React from 'react';

const Footer = () => {
    return (
        <div className='bg-mainYellow mt-32 font-poppins' >
            <div className='container mx-auto p-1'>
                <div className="grid lg:grid-cols-2 grid-cols-1 gap-5 lg:py-20 py-10">
                    <div className='w-[80%]'>
                        <strong className='text-xl lg:text-3xl main-text-color ' > Let us handle your <br /> project, professionally.</strong>
                        <p className='pt-6'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla voluptatibus expedita voluptatum quaerat debitis amet aliquid minima, placeat adipisci consequuntur impedit quia aspernatur? Dolorum autem cumque beatae cupiditate, laboriosam quisquam.</p>
                    </div>
                    <div >
                        <form action="" className='flex flex-col gap-5 justify-center'>

                            <input
                                className='p-5 rounded'
                                type="email"
                                name='email'
                                placeholder='Your Email Address'
                            />
                            <input
                                className='p-5 rounded'
                                type="text"
                                name='name'
                                placeholder="Your Name / Company's Name"
                            />
                            <textarea
                                className='p-5 rounded'
                                rows="8"
                                name="message"
                                placeholder='Your Message'
                            >

                            </textarea>
                            <div>
                                <button className='main-button'>Send</button>
                            </div>
                        </form>
                    </div>
                </div>
                <div className='text-center pb-10'>
                    <p>copyright Orange labs {new Date().getFullYear()}</p>
                </div>
            </div>
        </div>
    );
};

export default Footer;