
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function StockOutUpdate() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [spareParts, setSpareParts] = useState([]);
    const [originalRecord, setOriginalRecord] = useState(null);
    const [formData, setFormData] = useState({
        stockout_id: '',
        sparepart_id: '',
        stockoutQuantity: '',
        stockoutUnitPrice: '',
        stockoutTotalPrice: 0,
        stockoutDate: ''
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [partsRes, stockOutRes] = await Promise.all([
                    fetch('http://localhost:5000/spare-parts'),
                    fetch(`http://localhost:5000/stock-out/${id}`)
                ]);
                const partsData = await partsRes.json();
                const stockOutData = await stockOutRes.json();
                setSpareParts(partsData);
                setOriginalRecord(stockOutData);
                setFormData({
                    stockout_id: stockOutData.stockout_id || stockOutData.id || '',
                    sparepart_id: stockOutData.sparepart_id || stockOutData.sparePartId || stockOutData.SparePartId || '',
                    stockoutQuantity: stockOutData.stockoutQuantity || stockOutData.stockOutQuantity || stockOutData.StockOutQuantity || '',
                    stockoutUnitPrice: stockOutData.stockoutUnitPrice || stockOutData.stockOutUnitPrice || stockOutData.StockOutUnitPrice || '',
                    stockoutTotalPrice: stockOutData.stockoutTotalPrice || stockOutData.stockOutTotalPrice || stockOutData.StockOutTotalPrice || 0,
                    stockoutDate: stockOutData.stockoutDate || stockOutData.stockOutDate || stockOutData.StockOutDate || ''
                });
            } catch (error) {
                console.error('Error loading stock out record:', error);
            }
        };

        fetchData();
    }, [id]);

    const selectedPart = spareParts.find((part) => String(part.sparepart_id) === String(formData.sparepart_id));

    useEffect(() => {
        if (selectedPart) {
            setFormData((prev) => ({
                ...prev,
                stockoutUnitPrice: selectedPart.unitprice || prev.stockoutUnitPrice
            }));
        }
    }, [selectedPart]);

    useEffect(() => {
        const qty = Number(formData.stockoutQuantity) || 0;
        const price = Number(formData.stockoutUnitPrice) || 0;
        setFormData((prev) => ({
            ...prev,
            stockoutTotalPrice: qty * price
        }));
    }, [formData.stockoutQuantity, formData.stockoutUnitPrice]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!selectedPart) {
            alert('Please select a spare part first.');
            return;
        }

        const stockoutQty = Number(formData.stockoutQuantity) || 0;
        if (stockoutQty <= 0) {
            alert('Enter a valid stock out quantity.');
            return;
        }

        const originalQty = Number(originalRecord?.stockoutQuantity || originalRecord?.stockOutQuantity || originalRecord?.StockOutQuantity || 0);
        const quantityDiff = stockoutQty - originalQty;
        const availableQuantity = Number(selectedPart.quantity || 0);

        if (quantityDiff > 0 && quantityDiff > availableQuantity) {
            alert('Cannot stock out more than available quantity.');
            return;
        }

        try {
            await fetch(`http://localhost:5000/stock-out/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const updatedQuantity = availableQuantity - quantityDiff;
            const updatedTotalPrice = updatedQuantity * (selectedPart.unitprice || 0);

            await fetch(`http://localhost:5000/spare-parts/${selectedPart.sparepart_id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    ...selectedPart,
                    quantity: updatedQuantity,
                    totalprice: updatedTotalPrice
                })
            });

            alert('Stock-out record updated successfully!');
            navigate('/stock-out');
        } catch (error) {
            console.error('Error updating stock-out record:', error);
            alert('Unable to update stock-out record. Check console for details.');
        }
    };

    const remainingQuantity = selectedPart
        ? Number(selectedPart.quantity || 0) - Number(formData.stockoutQuantity || 0)
        : 0;

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
            <div className="w-full max-w-xl bg-white rounded-3xl shadow-lg border p-8">
                <h1 className="text-2xl font-semibold text-center mb-6">Update Stock Out Record</h1>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <label className="block text-sm font-medium text-gray-700">Spare Part</label>
                    <select
                        name="sparepart_id"
                        value={formData.sparepart_id}
                        onChange={handleChange}
                        className="w-full rounded-2xl border px-4 py-3 bg-gray-50"
                    >
                        <option value="">Select spare part</option>
                        {spareParts.map((part) => (
                            <option key={part.sparepart_id} value={part.sparepart_id}>
                                {part.name} ({part.category}) - {part.quantity} available
                            </option>
                        ))}
                    </select>

                    {selectedPart && (
                        <div className="rounded-2xl border bg-gray-50 p-4 text-sm text-gray-700">
                            <p>Available quantity: {selectedPart.quantity}</p>
                            <p>Unit price: {selectedPart.unitprice}</p>
                        </div>
                    )}

                    <input
                        type="number"
                        name="stockoutQuantity"
                        placeholder="Stock Out Quantity"
                        value={formData.stockoutQuantity}
                        onChange={handleChange}
                        className="w-full rounded-2xl border px-4 py-3 bg-gray-50"
                    />

                    <input
                        type="date"
                        name="stockoutDate"
                        value={formData.stockoutDate}
                        onChange={handleChange}
                        className="w-full rounded-2xl border px-4 py-3 bg-gray-50"
                    />

                    <input
                        type="text"
                        name="stockoutUnitPrice"
                        value={formData.stockoutUnitPrice}
                        readOnly
                        className="w-full rounded-2xl border px-4 py-3 bg-gray-200"
                    />

                    <input
                        type="number"
                        name="stockoutTotalPrice"
                        value={formData.stockoutTotalPrice}
                        readOnly
                        className="w-full rounded-2xl border px-4 py-3 bg-gray-200"
                    />

                    {selectedPart && (
                        <p className={`text-sm ${remainingQuantity < 0 ? 'text-red-600' : 'text-gray-600'}`}>
                            Remaining quantity after stock out: {remainingQuantity}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-3 rounded-2xl font-semibold hover:bg-blue-700"
                    >
                        Update Stock Out
                    </button>
                </form>
            </div>
        </div>
    );
}
