import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import '../styles.css'


export default function CustomerForm({ onSaved, initial }) {
    const [form, setForm] = useState(initial || { name: '', email: '', phone: '', company: '', notes: '' })
    useEffect(() => setForm(initial || { name: '', email: '', phone: '', company: '', notes: '' }), [initial])


    const submit = async (e) => {
        e.preventDefault()
        try {
            if (initial && initial._id) await api.put(`/customers/${initial._id}`, form)
            else await api.post('/customers', form)
            onSaved()
            setForm({ name: '', email: '', phone: '', company: '', notes: '' })
        } catch (err) { alert(err.response?.data?.message || 'Error') }
    }


    return (
        <form className="customer-form" onSubmit={submit}>
            <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            <input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            <input placeholder="Company" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
            <textarea placeholder="Notes" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
            <button type="submit">Save</button>
        </form>
    )
}