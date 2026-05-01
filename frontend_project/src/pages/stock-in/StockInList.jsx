import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function StockInList() {

    const [stockins, setStockIns] = useState([]);

    const fetchStockIn = () => {
        fetch("http://localhost:5000/stock-in")
        .then((response) => response.json())
        .then((data) => {
            setStockIns(data);
        })
        .catch((error) => {
            console.error("Error fetching stock-in records:", error);
        });
    };

    const deleteStockIn = async (id) => {
        if (!window.confirm("Are you sure you want to delete this stock-in record?")) {
            return;
        }

        try {
            await fetch(`http://localhost:5000/stock-in/${id}`, {
                method: 'DELETE'
            });
            fetchStockIn();
        } catch (error) {
            console.error("Error deleting stock-in record:", error);
        }
    };

    useEffect(() => {
        fetchStockIn();
    }, []);


    return (
        <div>
           List of Stock In Records
           <div className="mt-4">
                <Link to="/stock-in/create" className="inline-block rounded-2xl bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                    Create Stock in record
                </Link>
            </div> 

            <table className="min-w-full mt-6 bg-white border">
                <thead>
                    <tr>
                        <th className="py-2 px-4 border-b">Stockin_id</th>
                        <th className="py-2 px-4 border-b">Sparepart_id</th>
                        <th className="py-2 px-4 border-b">StockinQuantity</th>
                        <th className="py-2 px-4 border-b">Stockindate</th>
                        <th className="py-2 px-4 border-b">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {stockins.map((stockin) => (
                        <tr key={stockin.stockin_id}>
                            <td className="py-2 px-4 border-b">{stockin.stockin_id}</td>
                            <td className="py-2 px-4 border-b">{stockin.sparepart_id}</td>
                            <td className="py-2 px-4 border-b">{stockin.stockinQuantity}</td>
                            <td className="py-2 px-4 border-b">{stockin.stockinDate}</td>
                            <td className="py-2 px-4 border-b space-x-2">
                                <Link to={`/stock-in/update/${stockin.stockin_id}`} className="text-blue-600 underline">Edit</Link>
                                <button onClick={() => deleteStockIn(stockin.stockin_id)} className="text-red-600 underline">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}