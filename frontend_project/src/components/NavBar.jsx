import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 text-slate-950">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-lg font-semibold text-white shadow-lg shadow-slate-950/10">
            S
          </span>
          <div className="leading-tight">
            <p className="text-base font-semibold">SIMS</p>
            <p className="text-xs text-slate-300">Inventory dashboard</p>
          </div>
        </Link>

        <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-slate-600">
          <Link to="/" className="rounded-full px-3 py-2 transition hover:bg-slate-100 hover:text-slate-900">Home</Link>
          <Link to="/spare-parts" className="rounded-full px-3 py-2 transition hover:bg-slate-100 hover:text-slate-900">Spare Parts</Link>
          <Link to="/stock-in" className="rounded-full px-3 py-2 transition hover:bg-slate-100 hover:text-slate-900">Stock In</Link>
          <Link to="/stock-out" className="rounded-full px-3 py-2 transition hover:bg-slate-100 hover:text-slate-900">Stock Out</Link>
          <Link to="/reports" className="rounded-full px-3 py-2 transition hover:bg-slate-100 hover:text-slate-900">Reports</Link>
        </div>

        <button
          type="button"
          onClick={() => {
            localStorage.removeItem('token')
            localStorage.removeItem('user')
            window.location.href = '/login'
          }}
          className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50"
        >
          Logout
        </button>
      </div>
    </nav>
  )
}

export default Navbar