import React, { useEffect, useState } from 'react';
import { decodeToken } from "react-jwt";
import DashServicesDataFetch from './DashServicesDataFetch';

const DashServices = () => {
    const token = localStorage.getItem('token')
    const myDecodedToken = decodeToken(token);
    const [orderData, setOrderData] = useState([])

    useEffect(() => {
        fetch('https://cretive-agency-server.onrender.com/finding-client?email=' + myDecodedToken.email)
            .then(res => res.json())
            .then(data => setOrderData(data))
    }, [])


    return (
        <>
            <div className='bg-white p-5 rounded-xl bg-white p-5 rounded-xl border border-slate-200 flex justify-between items-center '>
                <p className='text-xl font-medium'>Service list</p>
                <p className='font-medium'>Your Order count <span className='text-red-500'>{orderData.length}</span></p>
            </div>
            <div className='grid lg:grid-cols-2 grid-cols-1 gap-5 p-3'>
                {
                    orderData.map(items => <DashServicesDataFetch data={items} />)
                }
            </div>
        </>
    );
};

export default DashServices;