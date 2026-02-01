import React from 'react'
import { Outlet } from 'react-router-dom'

export const Master = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      
      {/* Header */}
      <header className="bg-gray-800 shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-center">
          <h3 className="text-xl font-semibold text-lime-300 tracking-wide">
            CRUD API
          </h3>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="bg-white rounded-lg shadow p-6">
          <Outlet />
        </div>
      </main>

    </div>
  )
}
