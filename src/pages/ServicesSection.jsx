import React from 'react'
import { Link } from 'react-router-dom'
import { useState } from 'react'


const ServicesHero = () => {
    const [active, setActive] = useState(null)

    const services = [
        {
            title: "Teeth Whitening",
            description: "Professional teeth whitening helps remove stains and gives your smile a brighter appearance."
        },

        {
            title: "Veneers",
            description: "Dental veneers improve the appearance of teeth and help create a beautiful smile."
        }
    ]

    const Treatment = [
        {
            title: "Filling",
            description: "Dental fillings help repair cavities and restore damaged teeth, keeping your smile healthy."
        },
        {
            title: "Extraction",
            description: "Tooth extraction safely removes damaged or problematic teeth to protect your oral health."
        },
        {
            title: "Scaling",
            description: "Professional teeth scaling removes plaque and tartar buildup, helping keep your teeth and gums healthy."
        },
    ]

    const Ortho = [
        {
            title: "Braces",
            description: "Braces help straighten crooked teeth, correct bite problems, and improve your smile through orthodontic treatment."
        },
        {
            title: "Aligners",
            description: "Clear aligners gradually straighten misaligned teeth using transparent, removable trays for a comfortable and discreet treatment."
        },
    ]


    return (
        <>

            <section className="bg-[#e4e1d0] min-h-[85vh] flex items-center px-5 pt-40 pb-24">

                <div className="max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                    <div className="animate-[fadeIn_1s_ease-in-out]">

                        <p className="text-[#203850] font-semibold tracking-[3px] mb-4">
                            OUR SERVICES
                        </p>

                        <h1 className="text-4xl md:text-6xl font-bold text-[#203850] leading-tight">
                            Complete Dental Care For Your Beautiful Smile
                        </h1>

                        <p className="text-gray-600 mt-6 leading-8 text-lg">
                            Discover professional dental services designed to
                            keep your teeth healthy and your smile beautiful.
                            Our experienced dental professionals are here to
                            provide comfortable and quality care.
                        </p>

                        <Link
                            to="/contact"
                            className="inline-block mt-8 bg-[#203850] text-[#e4e1d0] px-8 py-3 rounded-full font-semibold hover:bg-[#314c68] hover:scale-105 transition duration-300"
                        >
                            Book Appointment
                        </Link>

                    </div>

                    <div className="flex justify-center animate-[slideIn_1.2s_ease-in-out]">

                        <img
                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnhe75GP8DJ-kSLUL8_0eFz1zYNVc7dlN3TLUfJ8oLDQ&s=10"
                            alt="Dental Care"
                            className="w-full max-w-lg h-[350px] md:h-[430px] object-cover rounded-[40px] shadow-lg hover:scale-105 transition-transform duration-700"
                        />

                    </div>

                </div>

                <style>
                    {`
                    @keyframes fadeIn {
                        from {
                            opacity: 0;
                            transform: translateY(40px);
                        }
                        to {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }

                    @keyframes slideIn {
                        from {
                            opacity: 0;
                            transform: translateX(60px);
                        }
                        to {
                            opacity: 1;
                            transform: translateX(0);
                        }
                    }
                `}
                </style>




            </section>

            {/* Cosmetic  */}
            <section className="bg-white py-24 px-5">

                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

                    {/* Left Content */}

                    <div className="animate-fade-in">

                        <h2 className="text-3xl md:text-4xl font-bold text-[#2196c8] mb-4">
                            Best Cosmetic Dentistry
                        </h2>

                        <div className="w-40 h-[2px] bg-[#00c5c9] mb-5"></div>

                        <p className="text-[17px] leading-6 text-[#222] mb-10">
                            Cosmetic Dentistry is a Popular field of Dentistry.
                            However, it is equally important to get these procedures
                            done by a certified Cosmetic Dentist. Nabeel Dental
                            have Certified, Skilled, Experienced Cosmetic dentists
                            that aim to make your smile beautiful in the most non
                            invasive ways possible. As cosmetic dentists, we address
                            our patients concerns for any age, sex or facial
                            appearance giving them the best outcomes. Our lead
                            dentist Dr. Nabeel who is a cosmetic dentist has
                            completed his post graduation from Kings College London.
                            He is certified in dental and facial aesthetics and one
                            of the best cosmetic dentists in Lahore. For your smile
                            makeover, feel confident to speak to us .
                        </p>


                        <div className="space-y-0">

                            {services.map((service, index) => (

                                <div
                                    key={index}
                                    className="border-b border-gray-300"
                                >

                                    <button
                                        onClick={() =>
                                            setActive(active === index ? null : index)
                                        }
                                        className="w-full flex items-center gap-3 py-4 text-left font-semibold text-gray-700 hover:text-[#2196c8] transition-all duration-300"
                                    >

                                        <span className={`transition-transform duration-300 ${active === index ? "rotate-90" : ""
                                            }`}>
                                            ▶
                                        </span>

                                        {service.title}

                                    </button>

                                    <div
                                        className={`grid transition-all duration-300 ${active === index
                                            ? "grid-rows-[1fr] opacity-100"
                                            : "grid-rows-[0fr] opacity-0"
                                            }`}
                                    >

                                        <div className="overflow-hidden">

                                            <p className="text-gray-600 text-sm leading-6 pb-5 pl-6">
                                                {service.description}
                                            </p>

                                        </div>



                                    </div>

                                </div>

                            ))}

                        </div>


                    </div>



                    <div className="animate-fade-in">

                        <img
                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSS0Nh8ye_Bo3Rgf_clByfjKMSimssak3GhVHCaSdTSfw&s=10"
                            alt="Before and after cosmetic dental treatment"
                            className="w-150 h-120 object-cover rounded-tl-[70px] rounded-br-[70px] transition-all duration-500 hover:scale-[1.02] hover:shadow-xl"
                        />

                    </div>



                </div>

            </section>

            {/* Treatment's */}
            <section className="bg-white py-24 px-5">

                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

                    {/* Left Content */}

                    <div className="animate-fade-in">

                        <h2 className="text-3xl md:text-4xl font-bold text-[#2196c8] mb-4">
                            Treatment's
                        </h2>

                        <div className="w-40 h-[2px] bg-[#00c5c9] mb-5"></div>

                        <p className="text-[17px] leading-6 text-[#222] mb-10">
                            Root Canal Treatment helps treat infected or damaged
                            teeth while preserving your natural tooth and restoring
                            your dental health.
                        </p>


                        <div className="space-y-0">

                            {Treatment.map((Treatment, index) => (

                                <div
                                    key={index}
                                    className="border-b border-gray-300"
                                >

                                    <button
                                        onClick={() =>
                                            setActive(active === index ? null : index)
                                        }
                                        className="w-full flex items-center gap-3 py-4 text-left font-semibold text-gray-700 hover:text-[#2196c8] transition-all duration-300"
                                    >

                                        <span className={`transition-transform duration-300 ${active === index ? "rotate-90" : ""
                                            }`}>
                                            ▶
                                        </span>

                                        {Treatment.title}

                                    </button>

                                    <div
                                        className={`grid transition-all duration-300 ${active === index
                                            ? "grid-rows-[1fr] opacity-100"
                                            : "grid-rows-[0fr] opacity-0"
                                            }`}
                                    >

                                        <div className="overflow-hidden">

                                            <p className="text-gray-600 text-sm leading-6 pb-5 pl-6">
                                                {Treatment.description}
                                            </p>

                                        </div>



                                    </div>

                                </div>

                            ))}

                        </div>


                    </div>



                    <div className="animate-fade-in">

                        <img

                            src="data:image/jpeg;base64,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"
                            alt="RCT Dental Treatment"
                            className="w-150 h-120 object-cover rounded-tl-[70px] rounded-br-[70px] transition-all duration-500 hover:scale-[1.02] hover:shadow-xl"
                        />

                    </div>



                </div>

            </section>

            {/* Dental Implant */}
            <section className="bg-white py-20 px-5">

                <div className="max-w-7xl mx-auto">

                    <div className="text-center mb-12">

                        <p className="text-[#2196c8] font-semibold mb-3">
                            ORAL & MAXILLOFACIAL SURGEON
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold text-[#203850]">
                            Keep Your Smile with Dental Implant
                        </h2>

                        <div className="w-40 h-[2px] bg-[#00c5c9] mx-auto mt-5"></div>

                    </div>


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">


                        <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-500">

                            <div className="flex flex-col sm:flex-row items-center">

                                <div className="p-6 sm:w-1/2">

                                    <p className="text-[#2196c8] text-sm font-semibold mb-2">
                                        DENTAL IMPLANT
                                    </p>

                                    <h2 className="text-2xl font-bold text-[#203850] mb-3">
                                        Single Tooth Implant
                                    </h2>

                                    <p className="text-gray-600 leading-7 mb-6">
                                        Replace a missing tooth with a dental implant
                                        that helps restore your natural smile and
                                        chewing ability.
                                    </p>



                                </div>

                                <div className="sm:w-1/2 w-full h-64 overflow-hidden">

                                    <img
                                        src="data:image/jpeg;base64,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"
                                        alt="Single Tooth Implant"
                                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                    />

                                </div>

                            </div>

                        </div>



                        <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-500">

                            <div className="flex flex-col sm:flex-row items-center">

                                <div className="p-6 sm:w-1/2">

                                    <p className="text-[#2196c8] text-sm font-semibold mb-2">
                                        DENTAL IMPLANT
                                    </p>

                                    <h2 className="text-2xl font-bold text-[#203850] mb-3">
                                        Full Mouth Implant
                                    </h2>

                                    <p className="text-gray-600 leading-7 mb-6">
                                        Full mouth dental implants help replace
                                        multiple missing teeth and support
                                        your smile restoration.
                                    </p>



                                </div>

                                <div className="sm:w-1/2 w-full h-64 overflow-hidden">

                                    <img
                                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwGSKYV5v47ISk-UTIChBj6nXu4XIAx_cqT3F_-3hQpQ&s=10"
                                        alt="Full Mouth Dental Implant"
                                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                    />

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* Braces / Aligners */}

            <section className="bg-white py-20 px-5">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

                    <div className="max-w-7xl mx-auto">
                        <div>
                            <h1 className="text-3xl md:text-4xl font-bold text-[#2196c8] mb-4">Braces / Aligners</h1>
                            <div className="w-60 h-[2px] bg-[#00c5c9] mb-5"></div>

                            <p className="text-[17px] leading-6 text-[#222] mb-10">Braces and aligners help straighten teeth and
                                improve your smile. They correct misaligned teeth and bite
                                problems through personalized dental treatment.</p>


                        </div>


                        <div className="space-y-0">

                            {Ortho.map((Ortho, index) => (

                                <div
                                    key={index}
                                    className="border-b border-gray-300"
                                >

                                    <button
                                        onClick={() =>
                                            setActive(active === index ? null : index)
                                        }
                                        className="w-full flex items-center gap-3 py-4 text-left font-semibold text-gray-700 hover:text-[#2196c8] transition-all duration-300"
                                    >

                                        <span className={`transition-transform duration-300 ${active === index ? "rotate-90" : ""
                                            }`}>
                                            ▶
                                        </span>

                                        {Ortho.title}

                                    </button>

                                    <div
                                        className={`grid transition-all duration-300 ${active === index
                                            ? "grid-rows-[1fr] opacity-100"
                                            : "grid-rows-[0fr] opacity-0"
                                            }`}
                                    >

                                        <div className="overflow-hidden">

                                            <p className="text-gray-600 text-sm leading-6 pb-5 pl-6">
                                                {Ortho.description}
                                            </p>

                                        </div>



                                    </div>

                                </div>

                            ))}

                        </div>


                    </div>
                    <div className="animate-fade-in">

                        <img
                            src="https://brightsmileclinic.infinityfree.me/wp-content/uploads/2026/12/braces-aligners-768x428.jpg"
                            alt="Before and after cosmetic dental treatment"
                            className="w-150 h-120 object-cover rounded-tl-[70px] rounded-br-[70px] transition-all duration-500 hover:scale-[1.02] hover:shadow-xl"
                        />

                    </div>
                </div>

            </section>

            {/* Kids Dentistry  */}

        <section className="py-10">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">

        <div className="flex-1">
            <h1 className="text-3xl md:text-4xl font-bold text-[#2196c8] mb-4">
                Kids Dentistry
            </h1>

            <div className="w-60 h-[2px] bg-[#00c5c9] mb-5"></div>

            <p className="text-lg leading-8 text-[#222]">
                Gentle check-ups, fluoride, sealants and fillings for children in a friendly, fear-free setting. Our caring dental team provides comfortable treatment to help kids maintain healthy teeth and beautiful smiles.
            </p>
        </div>

        <div className="flex-1 animate-fade-in">
            <img
                src="https://brightsmileclinic.infinityfree.me/wp-content/uploads/2026/12/kids-dentist-768x428.jpg"
                alt="Kids Dentistry"
                className="w-full h-[350px] object-cover rounded-tl-[70px] rounded-br-[70px] transition-all duration-500 hover:scale-[1.02] hover:shadow-xl"
            />
        </div>

    </div>
</section>



        </>
    )
}

export default ServicesHero

