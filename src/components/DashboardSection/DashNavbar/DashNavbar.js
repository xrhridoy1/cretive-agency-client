// import React, { useState } from 'react';

import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import Logo from '../../../images/logos/logo.png'
import { useNavigate } from 'react-router';
import { decodeToken } from "react-jwt";

const DashNavbar = ({ isOpen, setIsOpen }) => {
    const navigate = useNavigate();

    const token = localStorage.getItem('token')
    const myDecodedToken = decodeToken(token);
    return (
        <nav >
            <ul className='flex justify-between items-center'>
                <li>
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
                    <div className='py-5 hidden lg:block'>
                        <img
                            src={Logo}
                            className='h-8'
                            alt=""
                            onClick={() => navigate('/')}
                        />
                    </div>

                </li>
                <li className='flex gap-5 items-center'>
                    <div>
                        <p className='bg-yellow-500 px-5 text-white font-medium rounded'>{myDecodedToken.name}</p>
                    </div>

                    <div className='py-4 '>
                        {
                            myDecodedToken && <img
                                src={myDecodedToken?.picture || "https://via.placeholder.com/96"}
                                className='h-10 w-10 rounded-full'
                                alt=""
                            />
                        }
                    </div>

                </li>
            </ul>
        </nav>
    );
};

export default DashNavbar;