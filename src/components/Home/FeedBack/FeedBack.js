import React, { useEffect, useState } from 'react';
import CircularProgress from '@mui/material/CircularProgress';


const FeedBack = () => {
    const [feedback, setFeedback] = useState([])


    useEffect(() => {
        fetch('https://cretive-agency-server.onrender.com/all-feedback')
            .then(res => res.json())
            .then(data => {
                if (data) {
                    setFeedback(data)
                }
            })
    }, [])
    return (
        <div className='container mx-auto'>
            <div className='  text-xl lg:text-3xl font-semibold text-center pb-10' >
                <p className='main-text-color'>Clients<span className='brand-green-text'> Feedback</span> </p>
            </div>
            <div className='grid lg:grid-cols-3 grid-cols-1 gap-10 py-10 px-1 l'>
                {
                    feedback.length > 0 ? (
                        feedback.map(items => (

                            <div key={items.name} className='flex flex-col mx-auto rounded  p-3 border border-slate-300 w-[100%]' >
                                <div className='flex gap-2 items-center'>
                                    <img src={items.photoURL} className='rounded-full' style={{ width: '64px', height: '64px', objectFit: 'cover' }} alt="" />
                                    <div className='flex flex-col'>
                                        <strong>{items.name}</strong>
                                        <small className='font-medium text-xs'>{items.Working}</small>
                                    </div>
                                </div>
                                <p className='text-slate-500'>
                                    {items.description}
                                </p>
                            </div>
                        ))
                    ) : (
                        <>
                            <div className='text-center lg:col-span-3'>
                                <CircularProgress size={30} />
                            </div>
                        </>
                    )
                }

            </div>
        </div>
    );
};

export default FeedBack;