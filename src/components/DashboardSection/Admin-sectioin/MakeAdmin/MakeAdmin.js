import React, { useState } from 'react';

const MakeAdmin = () => {
    const [adminEmail, setAdminEmail] = useState('')

    const handleSubmit = () => {

        fetch('https://cretive-agency-server.onrender.com/adminEmail-added/' + adminEmail, {
            method: 'post',
            headers: { "Content-Type": "application/json" },
        })
            .then(res => res.json())
            .then(data => {
                if (data) {
                    alert('success')
                }
            })
    }
    return (
        <div>
            <div className='bg-white p-5 rounded-xl bg-white p-5 rounded-xl border border-slate-200'>
                <p className='text-xl font-medium'>Make Admin</p>
            </div>
            <div className='mt-2  p-4 rounded-xl bg-white border border-slate-200'>
                <form onSubmit={handleSubmit} action="">
                    <div className='grid lg:grid-cols-2 grid-cols-1 items-end gap-3'>
                        <div className='flex flex-col gap-3'>
                            <label className='font-medium' htmlFor="email">Email</label>
                            <input required type="email" id='email' className='p-2 border border-slate-300 rounded' placeholder='jhone@gmail.com' onChange={(e) => setAdminEmail(e.target.value)} />
                        </div>
                        <div>
                            <button className='green-button'>Submite</button>
                        </div>
                    </div>
                </form>
            </div>

        </div>
    );
};

export default MakeAdmin;