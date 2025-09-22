import React from 'react'

function Working() {
    return (
        <div className="py-16 bg-white text-center px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                How Our Advanced AI Chatbot Works
            </h2>

            <div className="mt-12 grid gap-10 md:grid-cols-3 max-w-6xl mx-auto">

                <div className="flex flex-col items-center bg-gray-50 p-8 rounded-2xl shadow hover:shadow-lg transition">
                    <div className="w-12 h-12 flex items-center justify-center rounded-full bg-indigo-600 text-white text-lg font-bold mb-4">
                        1
                    </div>
                    <h3 className="text-xl font-semibold">Provide Business Information</h3>
                    <p className="mt-2 text-gray-600">
                        Share your business details, and we’ll take it from there.
                    </p>
                </div>

                <div className="flex flex-col items-center bg-gray-50 p-8 rounded-2xl shadow hover:shadow-lg transition">
                    <div className="w-12 h-12 flex items-center justify-center rounded-full bg-indigo-600 text-white text-lg font-bold mb-4">
                        2
                    </div>
                    <h3 className="text-xl font-semibold">We Train the AI</h3>
                    <p className="mt-2 text-gray-600">
                        We’ll train the AI using your data to ensure accurate, personalized responses.
                    </p>
                </div>

                <div className="flex flex-col items-center bg-gray-50 p-8 rounded-2xl shadow hover:shadow-lg transition">
                    <div className="w-12 h-12 flex items-center justify-center rounded-full bg-indigo-600 text-white text-lg font-bold mb-4">
                        3
                    </div>
                    <h3 className="text-xl font-semibold">We Deploy on Your Website</h3>
                    <p className="mt-2 text-gray-600">
                        We deploy the fully-trained AI chatbot on your website, ready to assist.
                    </p>
                </div>

            </div>

            <div className="mt-12">
                <button className="px-8 py-4 bg-indigo-600 text-white font-semibold rounded-full shadow-lg hover:bg-indigo-700 transition">
                    Get Started
                </button>
            </div>
        </div>
    )
}

export default Working