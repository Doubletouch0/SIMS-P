import React, { useState, useEffect } from "react";

export default function CreateTier() {
    const [formData, setFormData] = useState({
        name: "",
        category: "",
        quantity: "",
        unitprice: "",
        totalprice: 0
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    // auto calculate total price
    useEffect(() => {
        const qty = Number(formData.quantity) || 0;
        const price = Number(formData.unitprice) || 0;

        setFormData((prev) => ({
            ...prev,
            totalprice: qty * price
        }));
    }, [formData.quantity, formData.unitprice]);

    const handleSubmit = (e) => {
        e.preventDefault();
        fetch("http://localhost:5000/spare-parts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        })
        .then((response) => response.json())
        .then((data) => {
           alert("Spare part created successfully!");
           window.location.href = "/spare-parts"; // redirect to list page
        })
        .catch((error) => {
            console.error("Error creating spare part:", error);
        });
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
            <div className="w-full max-w-xl bg-white rounded-3xl shadow-lg border p-8">

                <h1 className="text-2xl font-semibold text-center mb-6">
                    Create Spare Part
                </h1>

                <form onSubmit={handleSubmit} className="space-y-5">

                    <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full rounded-2xl border px-4 py-3 bg-gray-50"
                    />

                    <input
                        type="text"
                        name="category"
                        placeholder="Category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full rounded-2xl border px-4 py-3 bg-gray-50"
                    />

                    <input
                        type="number"
                        name="quantity"
                        placeholder="Quantity"
                        value={formData.quantity}
                        onChange={handleChange}
                        className="w-full rounded-2xl border px-4 py-3 bg-gray-50"
                    />

                    <input
                        type="number"
                        name="unitprice"
                        placeholder="Unit Price"
                        value={formData.unitprice}
                        onChange={handleChange}
                        className="w-full rounded-2xl border px-4 py-3 bg-gray-50"
                    />

                    {/* auto calculated field (read-only) */}
                    <input
                        type="number"
                        name="totalprice"
                        value={formData.totalprice}
                        readOnly
                        className="w-full rounded-2xl border px-4 py-3 bg-gray-200"
                    />

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-3 rounded-2xl font-semibold hover:bg-blue-700"
                    >
                        Save spare part
                    </button>

                </form>
            </div>
        </div>
    );
}