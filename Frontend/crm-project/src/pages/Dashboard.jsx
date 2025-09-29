import React from 'react'
import Customers from './Customers'
import Navbar from '../components/Navbar'

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">

      <Navbar />


      <main className="p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Your CRM Dashboard
        </h1>

        <div className="bg-white shadow-md rounded-xl p-6">
          <Customers />
        </div>
      </main>
    </div>
  )
}
