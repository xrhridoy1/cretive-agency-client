import React, { useContext, useEffect, useState } from 'react';
import { getId } from '../../../App';
import { decodeToken } from "react-jwt";
import CircularProgress from '@mui/material/CircularProgress';

const Order = () => {
    const [clickId, setClickId] = useContext(getId)
    const [findingData, setFindingData] = useState(null)

    const token = localStorage.getItem('token')
    const myDecodedToken = decodeToken(token);

    const [userData, setUserData] = useState({})

    const handleInput = (e) => {
        const newDetails = { ...userData };
        newDetails[e.target.name] = e.target.value;
        setUserData(newDetails)
    }

    const handleOnSubmit = () => {
        fetch('https://cretive-agency-server.onrender.com/order', {
            method: 'post',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData)
        })
            .then(res => res.json())
            .then(data => {
                if (data) {
                    alert(data.mes)
                }
            })
    }

    useEffect(() => {
        fetch('https://cretive-agency-server.onrender.com/click-services/' + clickId)
            .then(res => res.json())
            .then(data => {
                if (data) {
                    setFindingData(data.data)
                }
            });
    }, [clickId, setClickId])


    useEffect(() => {
        if (findingData && myDecodedToken) {
            setUserData({
                name: myDecodedToken.name || "",
                email: myDecodedToken.email || "",
                EventTitle: findingData.title || "",
                description: findingData.description || "",
                image: findingData.image || '',
                status: 'Pending',
            });
        }
    }, [findingData]);

    if (!findingData) {
        return (
            <>
                <div className='bg-white p-5 rounded-xl bg-white p-5 rounded-xl border border-slate-200'>
                    <p className='text-xl font-medium'>Order</p>
                </div>
                <div className='text-center mt-2'>
                    <p className='text-xl mb-3  text-red-500 font-medium'>Please Select a Service. What you Want ?</p>

                </div>
            </>
        );
    }

    return (
        <>
            {myDecodedToken && findingData ? (
                <>
                    <div className='bg-white p-5 rounded-xl bg-white p-5 rounded-xl border border-slate-200'>
                        <p className='text-xl font-medium'>Order</p>
                    </div>
                    <div className='max-w-md mx-auto pt-10'>


                        <form onSubmit={handleOnSubmit} className="flex flex-col gap-5">
                            <input
                                className='p-4 border border-slate-300 rounded'
                                type="text"
                                name="name"
                                onChange={handleInput}
                                value={myDecodedToken.name}
                                required
                                readOnly
                            />
                            <input
                                className='p-4 border border-slate-300 rounded'
                                type="email"
                                name="email"
                                onChange={handleInput}
                                value={myDecodedToken.email}
                                required
                                readOnly
                            />
                            <input
                                className='p-4 border border-slate-300 rounded'
                                type="text"
                                name="EventTitle"
                                onChange={handleInput}
                                value={findingData.title}
                                required
                                readOnly
                            />
                            <textarea
                                className='p-4 border border-slate-300 rounded'
                                rows={4}
                                name="description"
                                onChange={handleInput}
                                value={findingData.description}
                                required
                                readOnly
                            />
                            <div>
                                <button className="main-button">Send</button>
                            </div>
                        </form>

                    </div>
                </>
            ) : (
                <CircularProgress size={30} />
            )}

        </>
    );
};

export default Order;