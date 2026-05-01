import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function UpdateStockIn() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [spareParts, setSpareParts] = useState([]);
    const [formData, setFormData] = useState({
        stockin_id: '',
        sparepart_id: '',
        stockinQuantity: '',
        stockinDate: ''
    });
    const [originalQuantity, setOriginalQuantity] = useState(0);

    const selectedPart = spareParts.find(part => String(part.sparepart_id) === String(formData.sparepart_id));

    useEffect(() => {
        const fetchStockIn = async () => {
            try {
                const response = await fetch(`http://localhost:5000/stock-in/${id}`);
                const data = await response.json();
                setFormData({
                    stockin_id: data.stockin_id,
                    sparepart_id: data.sparepart_id,
                    stockinQuantity: data.stockinQuantity,
                    stockinDate: data.stockinDate
                });
                setOriginalQuantity(Number(data.stockinQuantity));
            } catch (error) {
                console.error('Error fetching stock-in record:', error);
            }
        };

        const fetchSpareParts = async () => {
            try {
                const response = await fetch('http://localhost:5000/spare-parts');
                const data = await response.json();
                setSpareParts(data);
            } catch (error) {
                console.error('Error fetching spare parts:', error);
            }
        };

        fetchStockIn();
        fetchSpareParts();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!selectedPart) {
            alert('Selected spare part does not exist.');
            return;
        }

        const newQuantity = Number(formData.stockinQuantity) || 0;
        if (newQuantity <= 0) {
            alert('Enter a valid stock in quantity.');
            return;
        }

        const quantityDiff = newQuantity - originalQuantity;
        const updatedQuantity = selectedPart.quantity + quantityDiff;
        if (updatedQuantity < 0) {
            alert('Resulting spare part quantity cannot be negative.');
            return;
        }

        try {
            await fetch(`http://localhost:5000/stock-in/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            await fetch(`http://localhost:5000/spare-parts/${selectedPart.sparepart_id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...selectedPart,
                    quantity: updatedQuantity,
                    totalprice: updatedQuantity * Number(selectedPart.unitprice || 0)
                })
            });

            alert('Stock-in record updated successfully!');
            navigate('/stock-in');
        } catch (error) {
            console.error('Error updating stock-in record:', error);
            alert('Could not update stock-in record. Check console for details.');
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
            <div className="w-full max-w-xl bg-white rounded-3xl shadow-lg border p-8">
                <h1 className="text-2xl font-semibold text-center mb-6">Update Stock In Record</h1>
                <form onSubmit={handleSubmit} className="space-y-5">
                    <input
                        type="text"
                        name="stockin_id"
                        placeholder="Stock In ID"
                        value={formData.stockin_id}
                        onChange={handleChange}
                        readOnly
                        className="w-full rounded-2xl border px-4 py-3 bg-gray-200"
                    />

                    <label className="block text-sm font-medium text-gray-700">Spare Part</label>
                    <select
                        name="sparepart_id"
                        value={formData.sparepart_id}
                        onChange={handleChange}
                        disabled
                        className="w-full rounded-2xl border px-4 py-3 bg-gray-100"
                    >
                        <option value="">Select spare part</option>
                        {spareParts.map((part) => (
                            <option key={part.sparepart_id} value={part.sparepart_id}>
                                {part.name} ({part.category})
                            </option>
                        ))}
                    </select>

                    {selectedPart && (
                        <div className="rounded-2xl border bg-gray-50 p-4 text-sm text-gray-700">
                            <p>Current available quantity: {selectedPart.quantity}</p>
                            <p>Unit price: {selectedPart.unitprice}</p>
                        </div>
                    )}

                    <input
                        type="number"
                        name="stockinQuantity"
                        placeholder="Stock In Quantity"
                        value={formData.stockinQuantity}
                        onChange={handleChange}
                        className="w-full rounded-2xl border px-4 py-3 bg-gray-50"
                    />

                    <input
                        type="date"
                        name="stockinDate"
                        placeholder="Stock In Date"
                        value={formData.stockinDate}
                        onChange={handleChange}
                        className="w-full rounded-2xl border px-4 py-3 bg-gray-50"
                    />

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-3 rounded-2xl font-semibold hover:bg-blue-700"
                    >
                        Update Stock In
                    </button>
                </form>
            </div>
        </div>
    );
}
