import React from 'react'

function Footer() {
    return (
        <div className="bg-gray-900 h-40 text-gray-300 py-8">
            <div className="mt-10 max-w-6xl mx-auto px-6 flex justify-center">
                <p className="text-center md:text-left">&copy; {new Date().getFullYear()} ConvoAI. All rights reserved.</p>
            </div>
        </div>
    )
}

export default Footer