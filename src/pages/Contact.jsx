
import React from 'react'
import { Link } from 'react-router-dom'

const Contact = () => {
    return (

        <section className="bg-[#e4e1d0] py-24 px-5">

            <div className="max-w-7xl mx-auto">

             
                <div className="text-center mb-14">

                    <p className="text-[#2196c8] font-semibold mb-3">
                        GET IN TOUCH
                    </p>

                    <h1 className="text-3xl md:text-5xl font-bold text-[#203850] mb-4">
                        Contact Us
                    </h1>

                    <div className="w-32 h-[2px] bg-[#00c5c9] mx-auto"></div>

                    <p className="text-gray-600 mt-5">
                        Have questions? We are here to help you.
                    </p>

                </div>


              
              
    
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

                

                    <div className="bg-[#203850] text-white rounded-2xl p-8 md:p-10 animate-fade-in">

                        <h2 className="text-3xl font-bold mb-5">
                            Let's Talk
                        </h2>

                        <p className="text-gray-300 leading-7 mb-10">
                            Your dental health is our priority.
                            Contact us today to book your appointment
                            or get more information about our services.
                        </p>


                        <div className="space-y-8">

                            <div className="flex gap-4 items-center">

                                <div className="bg-[#2196c8] p-4 rounded-full">
                                    📍
                                </div>

                                <div>
                                    <h3 className="font-semibold text-lg">
                                        Our Location
                                    </h3>

                                    <p className="text-gray-300 text-sm">
                                        Karachi, Pakistan
                                    </p>
                                </div>

                            </div>


                            <div className="flex gap-4 items-center">

                                <div className="bg-[#2196c8] p-4 rounded-full">
                                    📞
                                </div>

                                <div>
                                    <h3 className="font-semibold text-lg">
                                        Phone Number
                                    </h3>

                                    <p className="text-gray-300 text-sm">
                                        +92 300 1234567
                                    </p>
                                </div>

                            </div>


                            <div className="flex gap-4 items-center">

                                <div className="bg-[#2196c8] p-4 rounded-full">
                                    ✉️
                                </div>

                                <div>
                                    <h3 className="font-semibold text-lg">
                                        Email Address
                                    </h3>

                                    <p className="text-gray-300 text-sm">
                                        info@Dental.com
                                    </p>
                                </div>

                            </div>

                        </div>

                    </div>




                    <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10 animate-fade-in">

                        <h2 className="text-2xl font-bold text-[#203850] mb-7">
                            Send Us a Message
                        </h2>

                        <form className="space-y-5">

                            <div>

                                <label className="block text-gray-700 font-semibold mb-2">
                                    Your Name
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter your name"
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#2196c8] transition-all"
                                />

                            </div>


                            <div>

                                <label className="block text-gray-700 font-semibold mb-2">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#2196c8] transition-all"
                                />

                            </div>


                            <div>

                                <label className="block text-gray-700 font-semibold mb-2">
                                    Phone Number
                                </label>

                                <input
                                    type="tel"
                                    placeholder="Enter your phone number"
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#2196c8] transition-all"
                                />

                            </div>


                            <div>

                                <label className="block text-gray-700 font-semibold mb-2">
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter subject"
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#2196c8] transition-all"
                                />

                            </div>


                            <div>

                                <label className="block text-gray-700 font-semibold mb-2">
                                    Your Message
                                </label>

                                <textarea
                                    rows="4"
                                    placeholder="Write your message..."
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#2196c8] transition-all resize-none"
                                ></textarea>

                            </div>


                            <button
                                type="submit"
                                className="w-full bg-[#2196c8] text-white py-3 rounded-full font-semibold hover:bg-[#167ba8] hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                            >
                                Send Message →
                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </section>

    )
}

export default Contact
