import React from 'react';
import { Tr, Td } from 'react-super-responsive-table';

const DataFetchServices = ({ data, handleChange }) => {
    const { EventTitle, email, name, status, _id } = data;


    return (
        <Tr className="">
            <Td className="p-3">{EventTitle}</Td>
            <Td className="p-3">{email}</Td>
            <Td className="p-3">{name}</Td>
            <Td>
                <select
                    defaultValue={status}
                    onChange={(e) => handleChange(_id, e.target.value)}
                    className={`border rounded p-2 ${status === "Pending"
                            ? "text-red-500"
                            : status === "On going"
                                ? "text-yellow-500"
                                : "text-green-500"
                        }`}
                >
                    <option value="Pending">Pending</option>
                    <option value="On going">On going</option>
                    <option value="Done">Done</option>
                </select>
            </Td>
        </Tr >
    );
};

export default DataFetchServices;