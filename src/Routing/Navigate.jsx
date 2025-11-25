import React from 'react'
import { NavLink } from 'react-router'
import "./Navigate.css"
import Search from './pages/Search'
const Navigate = () => {
    return (
        <nav className="nav">
            <NavLink to="/" className={({ isActive }) => (isActive ? "link active" : "link")}>Home</NavLink>

            <NavLink to="/about" className={({ isActive }) => (isActive ? "link active" : "link")}>About</NavLink>

            <NavLink to="/movie" className={({ isActive }) => (isActive ? "link active" : "link")}>Movie</NavLink>
        </nav>



    )
}
export default Navigate;
