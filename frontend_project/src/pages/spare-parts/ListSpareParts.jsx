
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function SpareParts() {
  const [spareparts, setSpareParts] = useState([])

  const fetchSpareParts = () => {
    fetch('http://localhost:5000/spare-parts')
      .then((response) => response.json())
      .then((data) => {
        setSpareParts(data)
      })
      .catch((error) => {
        console.error('Error fetching spare parts:', error)
      })
  }

    useEffect(() => {
    fetchSpareParts()
  }, [])


  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-slate-200 bg-white/95 p-6 shadow-sm shadow-slate-900/5">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Spare Parts</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-950">Inventory list</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Review all current spare parts, stock levels, and pricing information in one polished view.
            </p>
          </div>
          <Link
            to="/spare-parts/create"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/10 transition hover:from-blue-700 hover:to-cyan-600"
          >
            Create New Spare Part
          </Link>
        </div>

        <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-4 text-left text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Name</th>
                <th className="px-4 py-4 text-left text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Category</th>
                <th className="px-4 py-4 text-left text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Quantity</th>
                <th className="px-4 py-4 text-left text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Unit Price</th>
                <th className="px-4 py-4 text-left text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Total Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {spareparts.length > 0 ? (
                spareparts.map((part) => (
                  <tr key={part.id} className="hover:bg-slate-50 transition-colors">
                    <td className="whitespace-nowrap px-4 py-4 text-sm text-slate-700">{part.name}</td>
                    <td className="whitespace-nowrap px-4 py-4 text-sm text-slate-700">{part.category}</td>
                    <td className="whitespace-nowrap px-4 py-4 text-sm text-slate-700">{part.quantity}</td>
                    <td className="whitespace-nowrap px-4 py-4 text-sm text-slate-700">{part.unitprice.toFixed(2)} RWF</td>
                    <td className="whitespace-nowrap px-4 py-4 text-sm text-slate-700">{part.totalprice.toFixed(2)} RWF</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-sm text-slate-500">
                    No spare parts available yet. Create a new item to get started.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
