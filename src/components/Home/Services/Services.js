import React, { useContext, useEffect, useState } from 'react';
import ServicesDataFetch from './ServicesDataFetch';
import { useNavigate } from 'react-router';
import { getId } from '../../../App';
import CircularProgress from '@mui/material/CircularProgress';


const Services = () => {
    const [servicesData, setServicesData] = useState([]);
    // const [clickId, setClickId] = useState(null);
    const navigate = useNavigate();
    const [, setClickId] = useContext(getId)

    const handleClick = (id) => {
        setClickId(id)
        navigate('/dashboard')
    }

    useEffect(() => {
        fetch('https://cretive-agency-server.onrender.com/all-services')
            .then(res => res.json())
            .then(data => setServicesData(data))
    }, []);


    return (
        <div className='container mx-auto py-5'>
            <div className='text-xl lg:text-3xl font-semibold text-center py-24' >
                <p className='main-text-color'>Provide awesome <span className='brand-green-text'> sevices</span> </p>

            </div>
            <div className='grid grid-cols-1 lg:grid-cols-3 gap-20 px-1' >
                {servicesData.length > 0 ? (
                    servicesData.map(items => <ServicesDataFetch handleClick={handleClick} key={items._id} servicesData={items} />)

                ) : (
                    <div className='text-center lg:col-span-3'>
                        <CircularProgress size={30} />
                    </div>
                )
                }
            </div>
        </div>
    );
};

export default Services;