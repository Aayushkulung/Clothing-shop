import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
    const linkClass = ({ isActive }) =>
        `px-4 py-2 rounded-lg transition ${isActive
            ? "bg-black text-white"
            : "text-gray-700 hover:bg-gray-200"
        }`;

    return (
        <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold">JerseyShop</h1>

            <div className="flex gap-4">
                <NavLink to="/" className={linkClass}>Home</NavLink>
                <NavLink to="/shop" className={linkClass}>Shop</NavLink>
                <NavLink to="/about" className={linkClass}>About</NavLink>
                <NavLink to="/contact" className={linkClass}>Contact</NavLink>
            </div>
        </nav>
    );
};

export default Navbar;