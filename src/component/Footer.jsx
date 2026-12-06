
import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <footer className="bg-[#203850] text-white pt-16 pb-6 px-5">

            <div className="max-w-7xl mx-auto">

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">

                    <div>
                        <h2 className="text-3xl font-bold mb-4">
                            DenTal
                        </h2>

                        <p className="text-gray-300 leading-7">
                            Your smile is our priority.
                            Book your dental appointments easily
                            with Sahulat and take care of your smile.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-xl font-bold mb-5">
                            Quick Links
                        </h3>

                        <ul className="space-y-3 text-gray-300">
                            <li>
                                <Link to="/" className="hover:text-[#2196c8] transition">
                                    Home
                                </Link>
                            </li>

                            <li>
                                <Link to="/about" className="hover:text-[#2196c8] transition">
                                    About Us
                                </Link>
                            </li>

                            <li>
                                <Link to="/services" className="hover:text-[#2196c8] transition">
                                    Services
                                </Link>
                            </li>

                            <li>
                                <Link to="/contact" className="hover:text-[#2196c8] transition">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

              
                    <div>
                        <h3 className="text-xl font-bold mb-5">
                            Our Services
                        </h3>

                        <ul className="space-y-3 text-gray-300">
                            <li>RCT Treatment</li>
                            <li>Orthodontics</li>
                            <li>Dental Checkup</li>
                            <li>Teeth Cleaning</li>
                            <li>Dental Consultation</li>
                        </ul>
                    </div>


                    <div>
                        <h3 className="text-xl font-bold mb-5">
                            Contact Us
                        </h3>

                        <ul className="space-y-4 text-gray-300">
                            <li className="flex gap-3">
                                <span>📍</span>
                                <span>Karachi, Pakistan</span>
                            </li>

                            <li className="flex gap-3">
                                <span>📞</span>
                                <span>+92 300 1234567</span>
                            </li>

                            <li className="flex gap-3">
                                <span>✉️</span>
                                <span>info@sahulat.com</span>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-gray-500 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

                    <p className="text-gray-300 text-sm text-center">
                        © 2026 Sahulat. All Rights Reserved.
                    </p>

                    <p className="text-gray-300 text-sm">
                        Made with  for Better Dental Care
                    </p>

                </div>

            </div>

        </footer>
    )
}

export default Footer
