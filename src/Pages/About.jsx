import React from "react";

const About = () => {
    return (
        <div className="bg-gray-100 min-h-screen">

            <div className="bg-gradient-to-r from-red-600 to-red-800 text-white py-20 text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    About JerseyHub
                </h1>
                <p className="text-lg max-w-2xl mx-auto">
                    Your trusted destination for premium football jerseys from top clubs and national teams around the world.
                </p>
            </div>

            <div className="max-w-6xl mx-auto px-6 py-16">

                <div className="mb-16 text-center">
                    <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                    <p className="text-gray-600 leading-relaxed max-w-3xl mx-auto">
                        JerseyHub was created for true football fans who want high-quality,
                        authentic-looking jerseys at affordable prices. We are passionate about
                        the beautiful game and aim to bring supporters closer to their favorite
                        teams through stylish and comfortable designs.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-10 mb-16">
                    <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
                        <h3 className="text-2xl font-semibold mb-4 text-red-600">
                            Our Mission
                        </h3>
                        <p className="text-gray-600">
                            To provide top-quality football jerseys that combine comfort,
                            durability, and style while delivering excellent customer service.
                        </p>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
                        <h3 className="text-2xl font-semibold mb-4 text-red-600">
                            Our Vision
                        </h3>
                        <p className="text-gray-600">
                            To become the leading online destination for football merchandise
                            worldwide and connect fans through their love of the sport.
                        </p>
                    </div>
                </div>

                <div>
                    <h2 className="text-3xl font-bold text-center mb-10">
                        Why Choose Us?
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white p-6 rounded-xl shadow-md text-center hover:scale-105 transition">
                            <h4 className="text-xl font-semibold mb-3">Premium Quality</h4>
                            <p className="text-gray-600">
                                High-quality materials designed for comfort and durability.
                            </p>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-md text-center hover:scale-105 transition">
                            <h4 className="text-xl font-semibold mb-3">Affordable Prices</h4>
                            <p className="text-gray-600">
                                Get your favorite team jerseys at competitive prices.
                            </p>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-md text-center hover:scale-105 transition">
                            <h4 className="text-xl font-semibold mb-3">Fast Delivery</h4>
                            <p className="text-gray-600">
                                Quick and reliable shipping right to your doorstep.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default About;