
import React, { useEffect, useRef, useState } from 'react'

const AboutSection = () => {

    const [counts, setCounts] = useState([0, 0, 0, 0])
    const sectionRef = useRef(null)

    const reviews = [
        {
            name: "Ayesha Khan",
            service: "Dental Treatment",
            review: "My experience was amazing. The doctors were very friendly and explained everything clearly. I am very happy with my treatment.",
            rating: 5,
            image: "https://brightsmileclinic.infinityfree.me/wp-content/uploads/2026/12/dr-sara-600x750.jpg"
        },
        {
            name: "Ahmed Ali",
            service: "Teeth Whitening",
            review: "The clinic provides excellent dental care. The staff was professional and the treatment process was very comfortable.",
            rating: 5,
            image: "https://brightsmileclinic.infinityfree.me/wp-content/uploads/2026/12/dr-ali-600x750.jpg"
        },
        {
            name: "Fatima Noor",
            service: "Cleani    ng Services",
            review: "I had a wonderful experience. The specialists were professional and the overall environment was clean and welcoming.",
            rating: 5,
            image: "https://brightsmileclinic.infinityfree.me/wp-content/uploads/2026/12/dr-maria-600x750.jpg"
        }
    ]

    const statistics = [
        {
            number: 2000,
            label: "CONSULTATIONS DONE"
        },
        {
            number: 50,
            label: "PATIENTS WEEKLY"
        },
        {
            number: 1999,
            label: "SATISFIED PATIENTS"
        },
        {
            number: 1500,
            label: "Cleaning Services"
        }
    ]

    useEffect(() => {

        let animationFrame
        let started = false

        const observer = new IntersectionObserver((entries) => {

            if (entries[0].isIntersecting && !started) {

                started = true

                const duration = 2000
                const startTime = performance.now()

                const animateNumbers = (currentTime) => {

                    const progress = Math.min(
                        (currentTime - startTime) / duration,
                        1
                    )

                    const smoothProgress = 1 - Math.pow(1 - progress, 3)

                    setCounts(
                        statistics.map((item) =>
                            Math.floor(item.number * smoothProgress)
                        )
                    )

                    if (progress < 1) {
                        animationFrame = requestAnimationFrame(animateNumbers)
                    }

                }

                animationFrame = requestAnimationFrame(animateNumbers)

                observer.disconnect()
            }

        }, {
            threshold: 0.3
        })

        if (sectionRef.current) {
            observer.observe(sectionRef.current)
        }

        return () => {
            observer.disconnect()
            cancelAnimationFrame(animationFrame)
        }

    }, [])

    return (
        <>

            <section className="bg-[#e4e1d0] py-40 px-5">

                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">

                    <div className="animate-[fadeIn_1s_ease-in-out]">

                        <p className="text-[#203850] font-semibold mb-3">
                            LET'S INTRODUCE
                        </p>

                        <h2 className="text-6xl font-bold text-[#203850]">
                            About Us
                        </h2>

                        <p className="text-xl text-gray-800 mt-8 leading-8">
                            We pride ourselves on offering the best services
                            related to dental and skin care treatments.
                        </p>

                        <p className="text-xl text-gray-800 mt-5 leading-8">
                            From a simple filling to difficult dental and skin
                            care treatments, we provide every treatment possible
                            with the help of trained specialists, modern
                            technology, and friendly support staff.
                        </p>

                    </div>

                    <div className="overflow-hidden rounded-4xl animate-[slideIn_1s_ease-in-out]">

                        <img
                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmQ67TQEdK12rE6hVx6kvFWIDjohsXJVtyxo5Ch3jbOg&s=10"
                            alt="Dental Clinic"
                            className="w- h-[390px] md:h-[420px] object-cover rounded-4xl m "
                        />

                    </div>

                </div>

                <style>
                    {`
                        @keyframes fadeIn {
                            from {
                                opacity: 0;
                                transform: translateY(30px);
                            }
                            to {
                                opacity: 1;
                                transform: translateY(0);
                            }
                        }

                        @keyframes slideIn {
                            from {
                                opacity: 0;
                                transform: translateX(50px);
                            }
                            to {
                                opacity: 1;
                                transform: translateX(0);
                            }
                        }
                    `}
                </style>

            </section>


            <section
                ref={sectionRef}
                className="bg-white py-28 px-5"
            >

                <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4">

                    {statistics.map((item, index) => (

                        <div
                            key={index}
                            className={`flex flex-col items-center justify-center text-center py-12 px-3
                            ${index % 2 !== 0 ? 'border-l border-gray-100' : ''}
                            ${index >= 2 ? 'md:border-l' : ''}
                            ${index < 2 ? 'border-b md:border-b-0 border-gray-100' : ''}
                            `}
                        >

                            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#14558b]">
                                {counts[index]}+
                            </h2>

                            <p className="text-[#299bc5] text-xs md:text-base tracking-[2px] mt-6 font-medium">
                                {item.label}
                            </p>

                        </div>

                    ))}

                </div>

            </section>

            <section className="bg-[#e4e1d0] py-24 px-5">

                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <p className="text-[#203850] font-semibold">
                            WHAT OUR PATIENTS SAY
                        </p>

                        <h2 className="text-5xl font-bold text-[#203850] mt-3">
                            Patient Reviews
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                        {reviews.map((item, index) => {
                          return(
                              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg">

                                <div className="flex items-center gap-4">
                                    <img src={item.image}
                                        alt={item.name}
                                        className="w-16 h-16 rounded-full object-cover"
                                    />

                                    <div>
                                        <h3 className="font-bold text-[#203850] text-lg">
                                            {item.name}
                                        </h3>

                                        <p className="text-gray-500 text-sm">
                                            {item.service}
                                        </p>
                                    </div>
                                </div>
                                <p className="text-yellow-500 text-xl mt-5">
                                    {"★".repeat(item.rating)}
                                </p>

                                <p className="text-gray-700 mt-4 leading-7">
                                    {item.review}
                                </p>



                            </div>
                          )
                        })}




                    </div>

                </div>
            </section>

        </>
    )
}

export default AboutSection
