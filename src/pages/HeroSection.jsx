
import React from 'react'
import { Link } from 'react-router-dom'
import thooth from '../assets/thooth.png'

const HeroSection = () => {

    const programs = [
        {

            title: "Get Healthy",
            description: "Maintain healthy teeth and gums with our professional dental checkups and treatments."
        },
        {
            title: "Perfect Smile",
            description: "Create your perfect smile with our teeth whitening and cosmetic dental treatments."
        },
        {
            title: "Perfect Your Teeth",
            description: "Improve your smile with modern braces, dental fillings and teeth alignment."
        },
        {

            title: "Skin Treatments",
            description: "Discover professional skin care treatments to help you feel confident and refreshed."
        }
    ]

    return (
        <>

            <section className="min-h-screen bg-[#e4e1d0] flex items-center px-5 py-24">

                <div className="max-w-6xl w-full mx-auto">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

                        <div>

                            <h1 className="text-4xl md:text-5xl font-bold text-[#203850] leading-tight">
                                Smiles Transformed,
                                <br />
                                Lives Brightened
                            </h1>

                            <p className="text-gray-600 mt-5 leading-relaxed">
                                Experience a dental journey that goes beyond oral
                                health. Our clinic is dedicated to transforming
                                smiles and bringing radiance to lives.
                            </p>

                            <Link
                                to="/contact"
                                className="inline-block mt-6 bg-[#203850] text-[#e4e1d0] px-7 py-3 rounded-full font-semibold hover:bg-[#314c68] transition"
                            >
                                Book an Appointment
                            </Link>

                        </div>

                        <div className="flex justify-center items-center">

                            <img
                                src={thooth}
                                alt="3D White Dental Tooth"
                                className="w-full max-w-md h-[400px] object-contain"
                            />

                        </div>

                    </div>

                </div>

            </section>


            <section className="bg-[#e4e1d0] px-5 py-24">

                <div className="max-w-7xl mx-auto bg-[#d5e8d4] rounded-[40px] p-8 md:p-16">

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">

                        <div>

                            <p className="text-[#299bc5] font-bold tracking-[3px] mb-4">
                                OUR PROGRAMS
                            </p>

                            <h2 className="text-4xl md:text-5xl font-bold text-[#203850] leading-tight">
                                Our
                                <br />
                                Programs
                            </h2>

                            <p className="text-gray-700 mt-7 leading-7">
                                Our main mission is to improve the health of
                                our patients by providing quality dental and
                                skin care treatments with modern technology
                                and professional specialists.
                            </p>

                        </div>


                        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-10">

                            {programs.map((item, index) => (

                                <div
                                    key={index}
                                    className="flex gap-5 items-start group"
                                >

                                    <div className="text-4xl group-hover:scale-110 transition duration-300">
                                        {item.icon}
                                    </div>

                                    <div>

                                        <h3 className="text-2xl font-bold text-[#14558b]">
                                            {item.title}
                                        </h3>

                                        <p className="text-gray-600 mt-4 leading-7">
                                            {item.description}
                                        </p>

                                    </div>

                                </div>

                            ))}

                        </div>

                    </div>

                </div>

            </section>

        </>
    )
}

export default HeroSection
