import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router';
import Logo from '../../../images/logos/logo.png'
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { decodeToken } from "react-jwt";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRightFromBracket } from '@fortawesome/free-solid-svg-icons'


const navLink = [
    { name: 'Home', path: "/" },
    { name: 'Dashboard', path: "/dashboard" },
    { name: 'Our Protfolio', path: "/protfolio" },
    { name: 'Our Team', path: "/team" },
    { name: 'Contact Us', path: "/contact" },

]


const Navbar = () => {
    const navigate = useNavigate()
    const [isOpen, setIsOpen] = useState(false);

    const token = localStorage.getItem('token')
    const myDecodedToken = decodeToken(token);

    return (
        <nav className="fixed top-0 left-0 right-0 bg-transparent text-black shadow-none z-50 backdrop-blur-lg">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}

                    <img className="text-xl font-bold h-10" src={Logo} alt="" />



                    <div className="hidden lg:flex space-x-6 items-center  main-nav">
                        {navLink.map((item) => (
                            <NavLink key={item.name} className="hover:border-b-2 border-green-400 transition font-medium" to={item.path}>{item.name}</NavLink>

                        ))}
                        {
                            myDecodedToken ? (
                                <>
                                    <p className='bg-yellow-500 text-white px-5  font-medium rounded'>{myDecodedToken.name}</p>
                                    <p
                                        onClick={() => {
                                            localStorage.removeItem('token');
                                            navigate('/login')

                                        }}
                                        className='font-medium cursor-pointer'
                                    >
                                        <FontAwesomeIcon icon={faArrowRightFromBracket} /> Log Out</p>
                                </>
                            ) : (

                                <button onClick={() => navigate('/login')} className='main-button'>Login</button>
                            )
                        }
                    </div>



                    <div className="lg:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 rounded-md focus:outline-none transition"
                        >
                            {
                                isOpen ? (<CloseIcon />) : (<MenuIcon />)
                            }
                        </button>
                    </div>
                </div>
            </div>


            {
                isOpen && (
                    <div className="lg:hidden bg-white shadow-md container mx-auto">
                        <div className="px-2 pt-2 pb-3 space-y-1  main-nav">

                            {
                                navLink.map((item) => (
                                    <NavLink key={item.name} className="block px-3 py-2 rounded-md text-base font-medium text-black text-center hover:bg-gray-100" to={item.path}>{item.name}</NavLink>

                                ))
                            }
                            {
                                myDecodedToken ? (
                                    <>
                                        <div className='text-center '>
                                            <p className='bg-yellow-500 text-white px-5  font-medium rounded '>{myDecodedToken.name}</p>
                                        </div>
                                        <p
                                            onClick={() => {
                                                localStorage.removeItem('token');
                                                navigate('/login')

                                            }}
                                            className='font-medium cursor-pointer text-center'
                                        >
                                            <FontAwesomeIcon icon={faArrowRightFromBracket} /> Log Out</p>
                                    </>
                                ) : (

                                    <button onClick={() => navigate('/login')} className='main-button w-full'>Login</button>
                                )
                            }
                        </div>
                    </div>
                )
            }
        </nav >
    );
};

export default Navbar;