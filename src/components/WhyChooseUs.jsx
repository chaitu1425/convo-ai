import React from 'react'
import { FaLightbulb } from "react-icons/fa";
import { FaDollarSign } from "react-icons/fa";
import { TbHeartHandshake } from "react-icons/tb";
import { BsBuildings } from "react-icons/bs";
import { IoMdPeople } from "react-icons/io";

function WhyChooseUs() {
  return (
    <div className="py-20 bg-gray-50 text-center px-6">
      <p className="uppercase text-indigo-600 font-semibold tracking-wide">
        Why Choose Us?
      </p>

      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
        Seamless Solutions For Your Growing Business
      </h2>

      <div className="mt-12 grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
        
        <div className="bg-white p-8 rounded-2xl flex flex-col items-center gap-2 shadow hover:shadow-lg transition">
          <FaLightbulb size={30} className='text-[#ff4d2d]' />
          <h3 className="text-xl font-semibold">Customized Chatbot</h3>
          <p className="mt-2 text-gray-600">
            Your needs, our solutions—-custom-fit for success.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl flex flex-col items-center gap-2 shadow hover:shadow-lg transition">
          <TbHeartHandshake size={30} className='text-red-400'  />
          <h3 className="text-xl font-semibold">Always by Your Side</h3>
          <p className="mt-2 text-gray-600">
            Support that’s available when you need it, day or night.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl flex flex-col items-center gap-2 shadow hover:shadow-lg transition">
          <FaDollarSign size={30} className='text-green-500' />
          <h3 className="text-xl font-semibold">Honest, Transparent Pricing</h3>
          <p className="mt-2 text-gray-600">
            No surprises, just clear and affordable pricing.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl flex flex-col items-center gap-2 shadow hover:shadow-lg transition">
          <BsBuildings size={30} />
          <h3 className="text-xl font-semibold">Ready to Grow</h3>
          <p className="mt-2 text-gray-600">
            Scalable services that grow with your business, effortlessly.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl flex flex-col items-center justify-center gap-2 shadow hover:shadow-lg transition md:col-span-2 lg:col-span-2 lg:mx-auto md:mx-auto">
          <IoMdPeople size={30} className='text-blue-500' />
          <h3 className="text-xl font-semibold">Expertise You Can Trust</h3>
          <p className="mt-2 text-gray-600">
            A team committed to providing impactful solutions.
          </p>
        </div>

      </div>

      <div className="mt-12">
        <button className="px-8 py-4 bg-indigo-600 text-white font-semibold rounded-full shadow-lg hover:bg-indigo-700 transition">
          Contact Us
        </button>
      </div>
    </div>
  )
}

export default WhyChooseUs