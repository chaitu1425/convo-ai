import React from 'react'
import { SiTheconversation } from "react-icons/si";
import { AiFillThunderbolt } from "react-icons/ai";
import { SiCivicrm } from "react-icons/si";
function Features() {
  return (
    <div className="py-16 bg-gray-50 text-center px-6">
      <p className="uppercase text-indigo-600 font-semibold tracking-wide">
        Key Features
      </p>

      <h2 className="text-xl md:text-4xl font-bold mt-2">
        AI that simplifies every customer interaction.
      </h2>

      <div className="mt-12 grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
        
        <div className="bg-white p-8 flex flex-col items-center justify-center gap-2 rounded-2xl shadow-md hover:shadow-xl transition">
          <SiTheconversation size={30} className='text-gray-600' />
          <h3 className="text-xl font-semibold">Conversational AI</h3>
          <p className="mt-2 text-gray-600">
            Respond intelligently with GPT-powered natural language understanding
          </p>
        </div>

        <div className="bg-white p-8 flex flex-col items-center justify-center gap-2 rounded-2xl shadow-md hover:shadow-xl transition">
          <AiFillThunderbolt size={30} className='text-[#ff4d2d]' />
          <h3 className="text-xl font-semibold">Intelligent Lead Capture</h3>
          <p className="mt-2 text-gray-600">
            Automatically capture and qualify leads in real-time.
          </p>
        </div>

        <div className="bg-white p-8 flex flex-col items-center justify-center gap-2 rounded-2xl shadow-md hover:shadow-xl transition">
          <SiCivicrm size={30} className='text-blue-400' />
          <h3 className="text-xl font-semibold">CRM Integration</h3>
          <p className="mt-2 text-gray-600">
            Sync chat data with your CRM tools for better follow ups.
          </p>
        </div>

      </div>
    </div>
  )
}

export default Features