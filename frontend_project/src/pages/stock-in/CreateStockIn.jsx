
import React, { useState, useEffect } from "react";

export default function CreateStockIn() {
    const [spareParts, setSpareParts] = useState([]);
    const [formData, setFormData] = useState({
        stockin_id: "",
        sparepart_id: "",
        stockinQuantity: "",
        stockinDate: ""
    });

    const selectedPart = spareParts.find(part => String(part.sparepart_id) === String(formData.sparepart_id));

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    useEffect(() => {
        const fetchSpareParts = async () => {
            try {
                const response = await fetch("http://localhost:5000/spare-parts");
                const data = await response.json();
                setSpareParts(data);
            } catch (error) {
                console.error("Error fetching spare parts:", error);
            }
        };

        fetchSpareParts();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!selectedPart) {
            alert("Please select a spare part before stocking in.");
            return;
        }

        const quantityToAdd = Number(formData.stockinQuantity) || 0;
        if (quantityToAdd <= 0) {
            alert("Enter a valid stock-in quantity.");
            return;
        }

        try {
            await fetch("http://localhost:5000/stock-in", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const updatedQuantity = selectedPart.quantity + quantityToAdd;
            const updatedTotalPrice = updatedQuantity * Number(selectedPart.unitprice || 0);

            await fetch(`http://localhost:5000/spare-parts/${selectedPart.sparepart_id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    ...selectedPart,
                    quantity: updatedQuantity,
                    totalprice: updatedTotalPrice
                })
            });

            alert("Stock-in record created successfully!");
            window.location.href = "/stock-in";
        } catch (error) {
            console.error("Error creating stock-in record:", error);
            alert("Could not save stock-in record. Check console for details.");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
            <div className="w-full max-w-xl bg-white rounded-3xl shadow-lg border p-8">
                <h1 className="text-2xl font-semibold text-center mb-6">Create Stock In Record</h1>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <input
                        type="text"
                        name="stockin_id"
                        placeholder="Stock In ID"
                        value={formData.stockin_id}
                        onChange={handleChange}
                        className="w-full rounded-2xl border px-4 py-3 bg-gray-50"
                    />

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
                        Save Stock In
                    </button>
                </form>
            </div>
        </div>
    );
}