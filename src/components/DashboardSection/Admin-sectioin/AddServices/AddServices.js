import React, { useState } from 'react';

const AddServices = () => {
    const [info, setInfo] = useState({});
    const [inputFile, setInputFile] = useState(null)


    const handleOnChange = (e) => {
        const newInfo = { ...info }
        newInfo[e.target.name] = e.target.value;
        setInfo(newInfo)
    }


    const handleOnSubmite = () => {

        const data = new FormData();
        data.append('image', inputFile)
        data.append('title', info.title)
        data.append('description', info.description)
        if (inputFile) {
            fetch('https://cretive-agency-server.onrender.com/services', {
                method: "post",
                body: data
            })
                .then((response) => response.json())
                .then(success => {
                    alert(success.message);

                })
        }

        
    }

    return (
        <div >
            <div className='bg-white p-5 rounded-xl border border-slate-200'>
                <p className='text-xl font-medium'>Add Services</p>
            </div>
            <form action="" onSubmit={handleOnSubmite}>
                <div className='mt-2  p-4 rounded-xl bg-white border border-slate-200'>

                    <div className='grid lg:grid-cols-2 grid-cols-1 gap-5'>
                        <div className='flex flex-col gap-10'>
                            <div className='flex flex-col gap-3'>
                                <label className='font-medium' htmlFor="title">Service Title</label>
                                <input
                                    onChange={handleOnChange}
                                    required
                                    type="text"
                                    id='title'
                                    name='title'
                                    className='p-5 border border-slate-300 rounded'
                                    placeholder='Enter Title'
                                />
                            </div>
                            <div className='flex flex-col gap-3'>
                                <label className='font-medium' htmlFor="description">Description</label>
                                <textarea
                                    onChange={handleOnChange}
                                    required
                                    name="description"
                                    id="description"
                                    className='p-5 border border-slate-300 rounded'
                                    placeholder='Enter Description'
                                    rows='5'
                                ></textarea>
                            </div>
                        </div>
                        <div className='flex flex-col gap-3'>
                            <label className='font-medium' htmlFor="icon">icon</label>
                            <input
                                onChange={(e) => setInputFile(e.target.files[0])}
                                required
                                type="file"
                                name="image"
                                id='icon'
                                className='p-4 border border-slate-300 rounded' />
                        </div>
                    </div>
                </div>

                <div className='flex justify-end my-3 px-2 lg:px-10 '>
                    <button className='green-button'>Submite</button>
                </div>
            </form>
        </div>
    );
};

export default AddServices;