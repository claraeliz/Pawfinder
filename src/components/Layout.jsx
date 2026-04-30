import { useState } from "react"
import { Outlet } from "react-router-dom"
import Sidebar from "./Sidebar"

function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen">
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className={`fixed lg:static z-30 h-full transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>

      <main className="flex-1 p-6 overflow-y-auto min-w-0">
        <button
          className="lg:hidden mb-4 p-2 rounded-lg bg-white shadow text-[#9B89C4] text-xl leading-none cursor-pointer"
          onClick={() => setSidebarOpen(true)}
        >
          ☰
        </button>
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
