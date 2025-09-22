import React from 'react'
import { MdOutlineSlowMotionVideo } from "react-icons/md";
import img from '../assets/chatbot-voice-controlled.png'
import Features from '../components/Features';
import Working from '../components/Working';
import WhyChooseUs from '../components/WhyChooseUs';
import Pricing from '../components/Pricing';
import Testimonials from '../components/Testimonials';
import Footer from './Footer';
function Home() {
    return (
        <div className='w-[100%] '>
        <section className='min-h-screen flex items-center justify-center flex-col gap-10 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white px-6'> 
            <div className='flex flex-row items-center justify-center '>
                <div className="flex-1 text-center md:text-left">
                    <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                        The Future is AI—<br />ConvoAI
                    </h1>
                    <p className="mt-6 text-lg text-gray-200">
                        Engage customers with a human-like AI chatbot that provides instant, 24/7 support.
                    </p>

                    <div className="mt-8 flex gap-4 justify-center md:justify-start">
                        <button className="px-6 py-3 bg-white text-indigo-600 font-semibold rounded-full shadow-lg hover:bg-gray-200 transition">
                            Try Now
                        </button>
                        <button className="px-6 py-3 border border-white rounded-full flex items-center gap-1 font-semibold hover:bg-white/20 transition">
                            <MdOutlineSlowMotionVideo /> Watch Video
                        </button>
                    </div>
                </div>

                <div className="flex-1 ">
                    <img
                        src={img}
                        alt="AI Chatbot"
                        className="w-full rounded-xl max-w-md mx-auto"
                    />
                </div>
            </div>
        </section>   
            <Features />
            <Working />
            <WhyChooseUs />
            <Pricing />
            <Testimonials />
            <Footer />
        </div>
    )
}

export default Home