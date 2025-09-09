import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router';
import DashNavbar from '../DashNavbar/DashNavbar';
import CloseIcon from '@mui/icons-material/Close';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCartShopping, faBasketShopping, faMessage, faPlus, faUserPlus } from '@fortawesome/free-solid-svg-icons'
import Logo from '../../../images/logos/logo.png';


const Dashboard = ({ admin }) => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    return (
        <div className='grid lg:grid-cols-6 gap-2 container mx-auto py-5'>
            <div className='font-medium bg-white shadow flex-col gap-5 px-5 pt-10 hidden lg:flex h-[89vh] overflow-y-auto  mt-[60px] rounded-xl d-nav select-none'>
                {
                    admin ? (
                        <>
                            <NavLink to={'/dashboard'} end><FontAwesomeIcon icon={faBasketShopping} /> Service list</NavLink>
                            <NavLink to={'admin-section/add-service'}><FontAwesomeIcon icon={faPlus} /> Add Services</NavLink>
                            <NavLink to={'admin-section/make-admin'}><FontAwesomeIcon icon={faUserPlus} /> Make Admin</NavLink>
                        </>
                    ) : (
                        <>

                            <NavLink to={'/dashboard'} end>  <FontAwesomeIcon icon={faCartShopping} /> Order</NavLink>
                            <NavLink to={'service'}><FontAwesomeIcon icon={faBasketShopping} /> Service list</NavLink>
                            <NavLink to={'review'}><FontAwesomeIcon icon={faMessage} /> Review</NavLink>
                        </>
                    )
                }

            </div>
            <div className='col-span-5'>
                <div className='fixed top-0 px-4 right-0 left-0 bg-white w-full shadow'>
                    <div className='container mx-auto'>
                        <DashNavbar isOpen={isOpen} setIsOpen={setIsOpen} />
                    </div>
                </div>
                {
                    isOpen && (
                        <div className='z-30 h-full bg-white fixed left-0 top-0 w-64 lg:hidden'>
                            <div className='flex justify-between p-2'>
                                <div className='py-5'>
                                    <img
                                        src={Logo}
                                        className='h-8'
                                        alt=""
                                        onClick={() => navigate('/')}
                                    />
                                </div>
                                <button onClick={() => setIsOpen(false)}> <CloseIcon /></button>
                            </div>
                            <div className='flex flex-col gap-5 px-5 d-nav select-none'>
                                {
                                    admin ? (
                                        <>
                                            <NavLink to={'/dashboard'} end><FontAwesomeIcon icon={faBasketShopping} /> Service list</NavLink>
                                            <NavLink to={'admin-section/add-service'}><FontAwesomeIcon icon={faPlus} /> Add Services</NavLink>
                                            <NavLink to={'admin-section/make-admin'}><FontAwesomeIcon icon={faUserPlus} /> Make Admin</NavLink>
                                        </>
                                    ) : (
                                        <>

                                            <NavLink to={'/dashboard'} end>  <FontAwesomeIcon icon={faCartShopping} /> Order</NavLink>
                                            <NavLink to={'service'}><FontAwesomeIcon icon={faBasketShopping} /> Service list</NavLink>
                                            <NavLink to={'review'}><FontAwesomeIcon icon={faMessage} /> Review</NavLink>
                                        </>
                                    )
                                }

                            </div>
                        </div>

                    )
                }
                <div className=' bg-[#F4F7FC] p-2 mt-[60px] h-[89vh] overflow-y-auto  rounded-xl'>
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;