import React from 'react'

const Home = () => {
  return (
    <div className="flex min-h-[calc(100vh-5rem)] items-center justify-center bg-gradient-to-b from-slate-100 to-slate-200 px-4 py-16">
      <div className="w-full max-w-4xl rounded-[2rem] border border-slate-200 bg-white p-10 shadow-2xl shadow-slate-900/10">
        <div className="space-y-8">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-blue-600">Inventory dashboard</p>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Manage spare parts, stock, and reports with ease
            </h1>
            <p className="max-w-2xl text-base leading-8 text-slate-600">
              A clean, simple dashboard to keep your stock organized and help your team move faster.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <p className="text-sm font-semibold text-slate-900">Spare parts inventory</p>
              <p className="mt-3 text-sm text-slate-600">View and manage your spare parts in one place.</p>
            </div>
            <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <p className="text-sm font-semibold text-slate-900">Stock flow</p>
              <p className="mt-3 text-sm text-slate-600">Track stock in and stock out activity clearly.</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-500">Ready to start?</p>
              <p className="text-sm text-slate-600">Use the menu to navigate to spare parts, stock, or reports.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="/spare-parts" className="inline-flex rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
                View spare parts
              </a>
              <a href="/reports" className="inline-flex rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
                Open reports
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home