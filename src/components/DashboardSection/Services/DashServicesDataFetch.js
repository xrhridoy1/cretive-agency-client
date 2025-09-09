import React from 'react';

const DashServicesDataFetch = ({ data }) => {
    const { EventTitle, description, image, status } = data;
    return (
        <div className='shadow p-4 max-w-sm mx-auto rounded-xl bg-white flex flex-col gap-3'>
            <div className='flex justify-between items-center'>
                <img src={`data:${image.contentType};base64,${image.data}`} className='h-20' alt="" />
                {
                    status === 'Pending' && <button className='bg-red-500 py-3 px-10 rounded font-medium text-white'>{status}</button>
                }
                {
                    status === 'Done' && <button className='bg-green-500 py-3 px-10 rounded font-medium text-white'>{status}</button>
                }
                {
                    status === 'On going' && <button className='bg-orange-500 py-3 px-10 rounded font-medium text-white'>{status}</button>
                }

            </div>
            <div>
                <h4 className='text-xl font-medium mb-2'>{EventTitle}</h4>
                <p className='text-slate-500'>{description}</p>
            </div>

        </div>
    );
};

export default DashServicesDataFetch;