import React from "react";

const Contact = () => {
    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
            <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-lg">
                <h1 className="text-3xl font-bold text-center mb-6">
                    Contact Us
                </h1>
                <form className="space-y-4">
                    <div>
                        <label className="block text-left font-medium mb-1">
                            Name
                        </label>
                        <input
                            type="text"
                            placeholder="Enter your name"
                            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-left font-medium mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-left font-medium mb-1">
                            Message
                        </label>
                        <textarea
                            rows="4"
                            placeholder="Write your message..."
                            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        ></textarea>
                    </div>


                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition duration-300"
                    >
                        Send Message
                    </button>
                </form>

                <p className="text-center text-sm text-gray-500 mt-4">
                    Or email us directly at support@jerseyshop.com
                </p>
            </div>
        </div>
    );
};

export default Contact;