
import React from 'react'
import SpareParts from './pages/spare-parts/ListSpareParts'
import CreateSparePart from './pages/spare-parts/CreateSparePart'
import SparePartDetails from './pages/spare-parts/SparePartDetails'
import UpdateSparePart from './pages/spare-parts/UpdateSparePart'
import ListReports from './pages/reports/ListReports'
import CreateReports from './pages/reports/CreateReports'
import ReportsDetails from './pages/reports/ReportsDetails'
import UpdateReports from './pages/reports/UpdateReports'
import ListStockOut from './pages/stock-out/ListStockOut'
import CreateStockOut from './pages/stock-out/CreateStockOut'
import StockOutDetails from './pages/stock-out/StockOutDetails'
import StockOutUpdate from './pages/stock-out/StockOutUpdate'
import StockInList from './pages/stock-in/StockInList'
import CreateStockIn from './pages/stock-in/CreateStockIn'
import StockInDetails from './pages/stock-in/StockInDetails'
import UpdateStockIn from './pages/stock-in/UpdateStockIn'
import Login from './pages/Login'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import { Routes, Route } from 'react-router-dom'

function App() {
  const pathname = window.location.pathname

  React.useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token && pathname !== '/login') {
      window.location.href = '/login'
    }
  }, [pathname])

  return (
    <div className="min-h-screen bg-slate-100 text-slate-950">
      {pathname !== '/login' && <Navbar />}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/spare-parts" element={<SpareParts />} />
          <Route path="/spare-parts/create" element={<CreateSparePart />} />
          <Route path="/spare-parts/:id" element={<SparePartDetails />} />
          <Route path="/spare-parts/update/:id" element={<UpdateSparePart />} />

          <Route path="/reports" element={<ListReports />} />
          <Route path="/reports/create" element={<CreateReports />} />
          <Route path="/reports/:id" element={<ReportsDetails />} />
          <Route path="/reports/update/:id" element={<UpdateReports />} />

          <Route path="/stock-out" element={<ListStockOut />} />
          <Route path="/stock-out/create" element={<CreateStockOut />} />
          <Route path="/stock-out/:id" element={<StockOutDetails />} />
          <Route path="/stock-out/update/:id" element={<StockOutUpdate />} />

          <Route path="/stock-in" element={<StockInList />} />
          <Route path="/stock-in/create" element={<CreateStockIn />} />
          <Route path="/stock-in/:id" element={<StockInDetails />} />
          <Route path="/stock-in/update/:id" element={<UpdateStockIn />} />

          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
    </div>
  )
}
export default App
