import React, { useState } from 'react'
import { MdOutlineSlowMotionVideo } from "react-icons/md";

function Testimonials() {
    const [open, setOpen] = useState(null);

    const toggleFAQ = (index) => {
        setOpen(open === index ? null : index);
    };


    const faqs = [
        {
            id: 1,
            question: "How does the AI Chatbot work?",
            answer:
                "Once you provide your business information, we train the AI with relevant data, and it’s deployed on your website to handle customer queries and assist with lead generation.",
        },
        {
            id: 2,
            question: "Can I customize the AI Chatbot for my business?",
            answer:
                "Yes! The AI Chatbot is fully customizable to reflect your brand’s voice, tone, and specific business needs.",
        },
        {
            id: 3,
            question: "Is the AI Chatbot available 24/7?",
            answer:
                "Yes, the AI Chatbot is available round-the-clock, ensuring customer queries are answered anytime, even outside regular business hours.",
        },
        {
            id: 4,
            question: "Will the AI Chatbot replace human agents?",
            answer:
                "While the AI Chatbot can handle common queries and tasks, human agents are still essential for complex issues. The chatbot helps by filtering and handling simple tasks, allowing agents to focus on more intricate matters.",
        },
        {
            id: 5,
            question: "How secure is the data handled by the AI Chatbot?",
            answer:
                "We prioritize security, and all customer interactions are handled using industry-standard encryption to protect sensitive data.",
        },
        {
            id: 6,
            question: "How do I integrate the AI Chatbot with my website?",
            answer:
                "The AI Chatbot is easy to integrate with your website. Once it's set up, our team will do it for you.",
        },
    ];


    return (
        // testimonial
        <div className="pt-10 bg-gray-50 " >
            <p className="text-center text-sm uppercase font-semibold tracking-wider text-blue-600 mb-3">
                Testimonials
            </p>

            <h2 className="text-center text-3xl md:text-4xl font-bold max-w-2xl mx-auto mb-16">
                Loved By Businesses Worldwide
            </h2>
            <div className="max-w-5xl mb-20 mx-auto grid gap-10 md:grid-cols-2">
                <div className="bg-white rounded-2xl shadow-lg p-8 relative">
                    <span className="text-6xl text-blue-100 absolute -top-4 left-4">“</span>
                    <h3 className="font-semibold text-lg mb-1">Forterra Developers</h3>
                    <p className="text-sm text-gray-500 mb-4">(Real Estate)</p>
                    <p className="text-gray-700 mb-6">
                        The AI chatbot has streamlined our client interactions, saving time
                        and improving lead capture.
                    </p>
                    <p className="font-semibold text-blue-600">— Ramakrishna</p>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-8 relative">
                    <span className="text-6xl text-blue-100 absolute -top-4 left-4">“</span>
                    <h3 className="font-semibold text-lg mb-1">UpkeeProperty</h3>
                    <p className="text-sm text-gray-500 mb-4">(Property Management)</p>
                    <p className="text-gray-700 mb-6">
                        The chatbot handles tenant inquiries quickly, improving response
                        time and client satisfaction.
                    </p>
                    <p className="font-semibold text-blue-600">— Neeraj Tripathi</p>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-8 relative">
                    <span className="text-6xl text-blue-100 absolute -top-4 left-4">“</span>
                    <h3 className="font-semibold text-lg mb-1">Yardful</h3>
                    <p className="text-sm text-gray-500 mb-4">(Lawn Services)</p>
                    <p className="text-gray-700 mb-6">
                        Our AI chatbot provides fast responses to customer inquiries,
                        enhancing efficiency and professionalism.
                    </p>
                    <p className="font-semibold text-blue-600">— Venkat</p>
                </div>
                <div className="bg-white rounded-2xl shadow-lg p-8 relative">
                    <span className="text-6xl text-blue-100 absolute -top-4 left-4">“</span>
                    <h3 className="font-semibold text-lg mb-1">Allinsure</h3>
                    <p className="text-sm text-gray-500 mb-4">(Insurance Company)</p>
                    <p className="text-gray-700 mb-6">
                        The chatbot has transformed how we manage client queries, offering
                        instant responses and better service.
                    </p>
                    <p className="font-semibold text-blue-600">— Nina</p>
                </div>
            </div>
            {/* FAQ */}
            <div>
                <section className="py-16 bg-white" >
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-center text-3xl md:text-4xl font-bold max-w-2xl mx-auto mb-15">Frequently Asked Questions</h2>
                    </div>

                    <div className="mt-10 max-w-3xl mx-auto space-y-4">
                        {faqs.map((faq) => (
                            <div
                                key={faq.id}
                                className="border rounded-xl p-5 cursor-pointer hover:shadow transition"
                                onClick={() => toggleFAQ(faq.id)}
                            >
                                <h3 className="text-lg font-semibold flex justify-between items-center">
                                    {faq.id}. {faq.question}
                                </h3>
                                {open === faq.id && (
                                    <p className="mt-2 text-gray-600">{faq.answer}</p>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            </div>
            {/* section - before footer */}
            <div className="py-20  bg-gradient-to-r from-indigo-800 to-blue-400 text-white text-center">
                <div className="max-w-2xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold">
                        Ready to Improve Your Business with an AI Chatbot?
                    </h2>

                    <p className="mt-4 text-lg text-gray-100">
                        Engage customers with a human-like AI chatbot that provides instant, 24/7 support.
                    </p>

                    <div className="mt-8  flex flex-col md:flex-row gap-4 justify-center">
                        <button className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-semibold shadow hover:bg-gray-100 transition">
                            Try Now
                        </button>
                        <button className="bg-transparent border flex items-center gap-1 border-white px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-indigo-600 transition">
                            <MdOutlineSlowMotionVideo /> Watch Video
                        </button>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Testimonials