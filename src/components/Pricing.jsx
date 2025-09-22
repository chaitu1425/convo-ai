import React, { useState } from 'react'
import { FaRegCircleCheck } from "react-icons/fa6";
import { AiFillThunderbolt } from "react-icons/ai";
import { FaBuilding } from "react-icons/fa";


function Pricing() {
    const [selected, setSelected] = useState("Pro");
  return (
   <div className="py-16" >
      <p className="text-center text-sm uppercase font-semibold tracking-wider text-blue-600 mb-2">
        Pricing Plans
      </p>

      <h2 className="text-center text-3xl md:text-4xl font-bold mb-12">
        Find The Perfect Plan For You
      </h2>

      <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto px-6">
        <div
          onClick={() => setSelected("Starter")}
          className={`cursor-pointer bg-white rounded-2xl shadow transition-all duration-300 p-8 flex flex-col ${
            selected === "Starter"
              ? "border-2 border-blue-600 scale-105 shadow-lg"
              : "hover:shadow-lg hover:scale-105"
          }`}
        >
          <h3 className="text-xl font-semibold mb-2">Starter Plan</h3>
          <p className="text-gray-600 mb-6">
            Basic features to get started. Ideal for individuals or small teams.
          </p>
          <p className="text-4xl font-bold mb-6">
            $19<span className="text-lg font-medium">/yr</span>
          </p>
          <ul className="space-y-3 flex-1 text-gray-600 ">
            <li className='flex items-center gap-1'><FaRegCircleCheck className='text-green-500' /> Access to core features</li>
            <li className='flex items-center gap-1'><FaRegCircleCheck className='text-green-500' /> Email support</li>
            <li className='flex items-center gap-1'><FaRegCircleCheck className='text-green-500' /> Single user</li>
          </ul>
          <button
            className={`mt-8 w-full py-3 rounded-xl font-semibold transition ${
              selected === "Starter"
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {selected === "Starter" ? "Selected" : "Get Started"}
          </button>
        </div>

        <div
          onClick={() => setSelected("Pro")}
          className={`cursor-pointer bg-white rounded-2xl shadow transition-all duration-300 p-8 flex flex-col ${
            selected === "Pro"
              ? "border-2 border-blue-600 scale-105 shadow-lg"
              : "hover:shadow-lg hover:scale-105"
          }`}
        >
          <h3 className="text-xl font-semibold mb-2">Pro Plan</h3>
          <p className="text-gray-600 mb-6">
            Advanced tools and integrations. Perfect for growing businesses.
          </p>
          <p className="text-4xl font-bold mb-6">
            $49<span className="text-lg font-medium">/yr</span>
          </p>
          <ul className="space-y-3 flex-1 text-gray-600">
            <li className='flex items-center gap-1'><AiFillThunderbolt className='text-orange-600'/> All Starter features</li>
            <li className='flex items-center gap-1'><AiFillThunderbolt className='text-orange-600'/>  Team collaboration tools</li>
            <li className='flex items-center gap-1'><AiFillThunderbolt className='text-orange-600'/>  Priority email support</li>
          </ul>
          <button
            className={`mt-8 w-full py-3 rounded-xl font-semibold transition ${
              selected === "Pro"
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {selected === "Pro" ? "Selected" : "Choose Pro"}
          </button>
        </div>

        <div
          onClick={() => setSelected("Enterprise")}
          className={`cursor-pointer bg-white rounded-2xl shadow transition-all duration-300 p-8 flex flex-col ${
            selected === "Enterprise"
              ? "border-2 border-blue-600 scale-105 shadow-lg"
              : "hover:shadow-lg hover:scale-105"
          }`}
        >
          <h3 className="text-xl font-semibold mb-2">Enterprise Plan</h3>
          <p className="text-gray-600 mb-6">
            Tailored solutions for large organizations with dedicated support.
          </p>
          <p className="text-4xl font-bold mb-6">Custom</p>
          <ul className="space-y-3 flex-1 text-gray-600">
            <li className='flex items-center gap-1'><FaBuilding className='text-gray-600' /> All Pro features</li>
            <li className='flex items-center gap-1'><FaBuilding className='text-gray-600' /> Dedicated account manager</li>
            <li className='flex items-center gap-1'><FaBuilding className='text-gray-600' /> Custom integrations</li>
          </ul>
          <button
            className={`mt-8 w-full py-3 rounded-xl font-semibold transition ${
              selected === "Enterprise"
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {selected === "Enterprise" ? "Selected" : "Contact Sales"}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Pricing