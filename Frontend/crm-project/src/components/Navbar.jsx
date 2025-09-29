import React, { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'


export default function Navbar() {
    const { user, logout } = useContext(AuthContext)
    return (
        <nav className="navbar">
            <span className="brand">CRM</span>
            <span className="user">{user?.name}</span>
            <button onClick={logout}>Logout</button>
        </nav>
    )
}