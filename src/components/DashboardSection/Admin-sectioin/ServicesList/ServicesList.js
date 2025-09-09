import React, { useEffect, useState } from 'react';
import DataFetchServices from './DataFetchServices';
import { Table, Thead, Tbody, Tr, Th, Td } from 'react-super-responsive-table'
import 'react-super-responsive-table/dist/SuperResponsiveTableStyle.css';
import CircularProgress from '@mui/material/CircularProgress';

const ServicesList = () => {
    const [allOrder, setAllOrder] = useState([]);


    const handleChange = (id, select) => {
        fetch(`https://cretive-agency-server.onrender.com/update-status/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ select }),
        })
            .then(res => res.json())
    }


    useEffect(() => {
        fetch('https://cretive-agency-server.onrender.com/finding-admin')
            .then(res => res.json())
            .then(data => setAllOrder(data))
    }, [])


    return (
        <div>
            <div className='bg-white p-5 rounded-xl border border-slate-200'>
                <p className='text-xl font-medium'>Service List</p>
            </div>

            <div className='mt-2 bg-white p-2 rounded-xl'>
                <Table className=" w-full text-left ">
                    <Thead className="bg-zinc-100 ">
                        <Tr className=''>
                            <Th className="p-2">Event Title</Th>
                            <Th className="p-2">Email</Th>
                            <Th className="p-2">Name</Th>
                            <Th className="p-2">Status</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {allOrder.length > 0 ? (
                            allOrder.map(item => (
                                <DataFetchServices handleChange={handleChange} key={item._id} data={item} />
                            ))
                        ) : (
                            <Tr>
                                <Td colSpan={4} className="p-3 text-center text-slate-500">
                                    <CircularProgress size={30} />
                                </Td>
                            </Tr>
                        )}
                    </Tbody>
                </Table>
            </div>
        </div>
    );
};

export default ServicesList;