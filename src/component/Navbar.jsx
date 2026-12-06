
import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <nav className="bg-[#203850] fixed w-full z-20 top-0 left-0 border-b border-[#e4e1d0]">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">

                <NavLink to="/" className="flex items-center">
                    <span className="text-2xl font-bold text-[#e4e1d0]">
                        DenTal
                    </span>
                </NavLink>

                <button
                    onClick={() => setIsOpen(!isOpen)}
                    type="button"
                    className="inline-flex items-center p-2 w-10 h-10 justify-center text-[#e4e1d0] rounded-lg md:hidden hover:bg-[#314c68]"
                >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 7h14M5 12h14M5 17h14" />
                    </svg>
                </button>

                <div className={`${isOpen ? 'block' : 'hidden'} w-full md:block md:w-auto`}>
                    <ul className="flex flex-col p-4 md:p-0 mt-4 border border-[#e4e1d0] rounded-lg md:flex-row md:space-x-8 md:mt-0 md:border-0">

                        <li>
                            <NavLink to="/" onClick={() => setIsOpen(false)} className="block py-2 px-3 text-[#e4e1d0] hover:text-white md:p-0">
                                Home
                            </NavLink>
                        </li>

                        <li>
                            <NavLink to="/about" onClick={() => setIsOpen(false)} className="block py-2 px-3 text-[#e4e1d0] hover:text-white md:p-0">
                                About
                            </NavLink>
                        </li>

                        <li>
                            <NavLink to="/services" onClick={() => setIsOpen(false)} className="block py-2 px-3 text-[#e4e1d0] hover:text-white md:p-0">
                                Services
                            </NavLink>
                        </li>

                        <li>
                            <NavLink to="/contact" onClick={() => setIsOpen(false)} className="block py-2 px-3 text-[#e4e1d0] hover:text-white md:p-0">
                                Contact
                            </NavLink>
                        </li>

                        <li className="flex flex-col gap-2 mt-3 md:hidden">
                            <NavLink to="/login" onClick={() => setIsOpen(false)} className="text-[#e4e1d0] py-2 px-3">
                                Login
                            </NavLink>

                            <NavLink to="/signup" onClick={() => setIsOpen(false)} className="bg-[#e4e1d0] text-[#203850] text-center font-semibold px-5 py-2 rounded-lg">
                                Sign Up
                            </NavLink>
                        </li>
                    </ul>
                </div>

                <div className="hidden md:flex items-center gap-4">
                    <NavLink to="/login" className="text-[#e4e1d0] font-semibold hover:text-white">
                        Login
                    </NavLink>

                    <NavLink to="/signup" className="bg-[#e4e1d0] text-[#203850] font-semibold px-5 py-2 rounded-lg hover:bg-white transition">
                        Sign Up
                    </NavLink>
                </div>

            </div>
        </nav>
    )
}

export default Navbar
