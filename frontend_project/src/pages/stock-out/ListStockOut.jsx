import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const ListStockOut = () => {
    const [records, setRecords] = useState([]);

    useEffect(() => {
        fetchRecords();
    }, []);

    const fetchRecords = async () => {
        const res = await axios.get('http://localhost:5000/stock-out');
        setRecords(res.data);
    };

    const deleteRecord = async (id) => {
        if (window.confirm("Are you sure?")) {
            await axios.delete(`http://localhost:5000/stock-out/${id}`);
            fetchRecords();
        }
    };

    return (
        <div className="p-8">
            <div className="flex justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Stock Out Records</h2>
                <Link to="/stock-out/create" className="bg-green-600 text-white px-4 py-2 rounded">Add New</Link>
            </div>
            <table className="w-full text-left border-collapse border border-gray-300">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="border p-2">Stock Out ID</th>
                        <th className="border p-2">Spare Part ID</th>
                        <th className="border p-2">Date</th>
                        <th className="border p-2">Qty</th>
                        <th className="border p-2">Unit Price</th>
                        <th className="border p-2">Total Price</th>
                        <th className="border p-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {records.map(r => (
                        <tr key={r.stockout_id || r.id} className="hover:bg-gray-50">
                            <td className="border p-2">{r.stockout_id || r.StockOutId || r.id}</td>
                            <td className="border p-2">{r.sparepart_id || r.sparePartId || r.SparePartId}</td>
                            <td className="border p-2">{r.stockoutDate || r.stockOutDate || r.StockOutDate}</td>
                            <td className="border p-2">{r.stockoutQuantity || r.stockOutQuantity || r.StockOutQuantity}</td>
                            <td className="border p-2">{r.stockoutUnitPrice || r.stockOutUnitPrice || r.StockOutUnitPrice}</td>
                            <td className="border p-2 text-green-700 font-bold">{(r.stockoutTotalPrice || r.stockOutTotalPrice || r.StockOutTotalPrice)} RWF</td>
                            <td className="border p-2 space-x-2">
                                <Link to={`/stock-out/update/${r.stockout_id || r.id}`} className="text-blue-600 underline">Edit</Link>
                                <button onClick={() => deleteRecord(r.stockout_id || r.id)} className="text-red-600 underline">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ListStockOut;