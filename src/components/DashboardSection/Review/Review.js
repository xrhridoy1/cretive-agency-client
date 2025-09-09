import React, { useState } from 'react';
import { decodeToken } from "react-jwt";

const Review = () => {

    const token = localStorage.getItem('token')
    const myDecodedToken = decodeToken(token);

    const [feedBack, setFeedBack] = useState({})
    const handleOnChange = (e) => {
        const newFeed = { ...feedBack };
        newFeed[e.target.name] = e.target.value;
        setFeedBack(newFeed);
    }


    const handleSubmit = () => {


        let data = { ...feedBack };

        if (myDecodedToken) {
            data = {
                ...feedBack,
                email: myDecodedToken.email,
                emailName: myDecodedToken.name,
                photoURL: myDecodedToken.picture,
            };
        }

        fetch('https://cretive-agency-server.onrender.com/feedback', {
            method: 'post',
            headers: {
                'content-type': 'application/json',
            },
            body: JSON.stringify(data)
        })
            .then(res => res.json())
            .then(data => {
                if (data) {
                    alert('success Your feedback')
                }
            })
    }


    return (
        <>
            <div className='bg-white p-5 rounded-xl bg-white p-5 rounded-xl border border-slate-200'>
                <p className='text-xl font-medium'>Feedback</p>
            </div>
            <form action="" onSubmit={handleSubmit} >
                <div className='max-w-sm flex flex-col gap-5 p-5'>
                    <input
                        type="text"
                        name="name"
                        required
                        placeholder='Enter Your Name'
                        className='p-5 border border-slate-300 rounded'
                        onBlur={handleOnChange}
                    />
                    <input
                        type="text"
                        name="Working"
                        placeholder='Your Working Status'
                        className='p-5 border border-slate-300 rounded'
                        required
                        onBlur={handleOnChange}
                    />
                    <textarea

                        rows={4}
                        name="description"
                        placeholder='Description'
                        className='p-5 border border-slate-300 rounded'
                        required
                        onBlur={handleOnChange}
                    />
                    <div>
                        <button className='main-button'>Submit</button>
                    </div>
                </div>
            </form >
        </>
    );
};

export default Review;