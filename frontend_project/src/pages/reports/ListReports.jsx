import React, { useEffect, useState } from 'react';

const ListReports = () => {
    const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
    const [spareParts, setSpareParts] = useState([]);
    const [stockOuts, setStockOuts] = useState([]);
    const [reportRows, setReportRows] = useState([]);
    const [statusRows, setStatusRows] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const partsRes = await fetch('http://localhost:5000/spare-parts');
                const stockOutRes = await fetch('http://localhost:5000/stock-out');
                const partsData = await partsRes.json();
                const stockOutData = await stockOutRes.json();
                setSpareParts(partsData);
                setStockOuts(stockOutData);
                generateReport(partsData, stockOutData, date);
            } catch (error) {
                console.error('Error fetching report data:', error);
            }
        };

        fetchData();
    }, [date]);

    const normalizeDate = (value) => {
        if (!value) return '';
        return value.split('T')[0];
    };

    const getStockOutQuantity = (partId, reportDate, stockOutData) => {
        const dailyRecords = stockOutData.filter((out) => {
            const outDate = normalizeDate(out.stockoutDate || out.stockOutDate || out.StockOutDate || '');
            return String(out.sparepart_id || out.sparePartId || out.SparePartId) === String(partId) && outDate === reportDate;
        });
        return dailyRecords.reduce((sum, out) => sum + Number(out.stockoutQuantity || out.stockOutQuantity || out.StockOutQuantity || 0), 0);
    };

    const generateReport = (partsData, stockOutData, selectedDate) => {
        const reportDate = normalizeDate(selectedDate);

        const partMap = partsData.reduce((map, part) => {
            const id = String(part.sparepart_id || part.id || part.SparePartId || part.sparePartId);
            map[id] = part;
            return map;
        }, {});

        const status = partsData.map((part) => {
            const partId = part.sparepart_id || part.id || part.SparePartId || part.sparePartId;
            const stockOutQty = getStockOutQuantity(partId, reportDate, stockOutData);
            const storedQty = Number(part.quantity || part.Quantity || 0);
            const remainingQty = storedQty - stockOutQty;

            return {
                partId,
                name: part.name || part.Name || 'Unknown',
                category: part.category || part.Category || 'N/A',
                storedQty,
                stockOutQty,
                remainingQty
            };
        });

        const stockOutReport = stockOutData
            .filter((out) => normalizeDate(out.stockoutDate || out.stockOutDate || out.StockOutDate) === reportDate)
            .map((out) => {
                const partId = String(out.sparepart_id || out.sparePartId || out.SparePartId || '');
                const part = partMap[partId] || {};
                return {
                    id: out.stockout_id || out.id,
                    sparepart_id: partId,
                    partName: part.name || part.Name || 'Unknown',
                    date: normalizeDate(out.stockoutDate || out.stockOutDate || out.StockOutDate),
                    quantity: out.stockoutQuantity || out.stockOutQuantity || out.StockOutQuantity,
                    unitPrice: out.stockoutUnitPrice || out.stockOutUnitPrice || out.StockOutUnitPrice,
                    totalPrice: out.stockoutTotalPrice || out.stockOutTotalPrice || out.StockOutTotalPrice
                };
            });

        setReportRows(stockOutReport);
        setStatusRows(status);
    };

    const handleGenerateReport = () => {
        generateReport(spareParts, stockOuts, date);
    };

    return (
        <div className="p-8">
            <h2 className="text-2xl font-bold mb-6">Daily Stock Report</h2>

            <div className="mb-8 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold mb-4">Generate Daily StockOut Report</h3>
                <div className="flex flex-col sm:flex-row sm:items-end sm:space-x-4 gap-4">
                    <label className="flex flex-col text-sm font-medium text-gray-700">
                        Report Date
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="mt-2 rounded-2xl border px-4 py-3 bg-gray-50"
                        />
                    </label>
                    <button
                        type="button"
                        onClick={handleGenerateReport}
                        className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                    >
                        Generate Report
                    </button>
                </div>
            </div>

            <div className="mb-10">
                <h3 className="text-xl font-semibold mb-4">Daily StockOut Report</h3>
                <div className="overflow-x-auto rounded-3xl border border-gray-200 bg-white shadow-sm">
                    <table className="min-w-full border-collapse border border-gray-200">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="border p-3">StockOut ID</th>
                                <th className="border p-3">Spare Part ID</th>
                                <th className="border p-3">Spare Part Name</th>
                                <th className="border p-3">Date</th>
                                <th className="border p-3">Qty</th>
                                <th className="border p-3">Unit Price</th>
                                <th className="border p-3">Total Price</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reportRows.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="border p-4 text-center text-gray-500">No stock-out records found for this date.</td>
                                </tr>
                            ) : (
                                reportRows.map((row) => (
                                    <tr key={`${row.id}-${row.sparepart_id}`} className="hover:bg-gray-50">
                                        <td className="border p-3">{row.id}</td>
                                        <td className="border p-3">{row.sparepart_id}</td>
                                        <td className="border p-3">{row.partName}</td>
                                        <td className="border p-3">{row.date}</td>
                                        <td className="border p-3">{row.quantity}</td>
                                        <td className="border p-3">{row.unitPrice}</td>
                                        <td className="border p-3">{row.totalPrice}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div>
                <h3 className="text-xl font-semibold mb-4">Daily Stock Status</h3>
                <div className="overflow-x-auto rounded-3xl border border-gray-200 bg-white shadow-sm">
                    <table className="min-w-full border-collapse border border-gray-200">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="border p-3">Spare Part Name</th>
                                <th className="border p-3">Category</th>
                                <th className="border p-3">Stored Qty</th>
                                <th className="border p-3">StockOut Qty</th>
                                <th className="border p-3">Remaining Qty</th>
                            </tr>
                        </thead>
                        <tbody>
                            {statusRows.map((row) => (
                                <tr key={row.partId} className="hover:bg-gray-50">
                                    <td className="border p-3">{row.name}</td>
                                    <td className="border p-3">{row.category}</td>
                                    <td className="border p-3 font-bold">{row.storedQty}</td>
                                    <td className="border p-3">{row.stockOutQty}</td>
                                    <td className={`border p-3 font-semibold ${row.remainingQty < 0 ? 'text-red-600' : 'text-green-600'}`}>
                                        {row.remainingQty}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ListReports;