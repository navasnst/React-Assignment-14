import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import CustomerForm from '../components/CustomerForm'

export default function Customers() {
  const [list, setList] = useState([])
  const [editing, setEditing] = useState(null)

  const load = async () => {
    try {
      const res = await api.get('/customers')
      setList(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const remove = async (id) => {
    if (!confirm('Delete?')) return
    await api.delete(`/customers/${id}`)
    load()
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-800">Customers</h2>


      <div className="bg-white shadow-md rounded-xl p-6">
        <CustomerForm onSaved={load} initial={editing} />
      </div>


      <ul className="space-y-4">
        {list.map((c) => (
          <li
            key={c._id}
            className="bg-white shadow-sm rounded-lg p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="text-gray-700">
              <strong className="text-lg text-gray-900">{c.name}</strong> —{" "}
              {c.company}
              {c.email && <span className="ml-2">| {c.email}</span>}
              {c.phone && <span className="ml-2">| {c.phone}</span>}
            </div>

            <div className="mt-3 sm:mt-0 flex space-x-3">
              <button
                onClick={() => setEditing(c)}
                className="px-3 py-1 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
              >
                Edit
              </button>
              <button
                onClick={() => remove(c._id)}
                className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
