import React from "react";
import heroImg from "../assets/img1.png";

const Hero = () => {
    return (
        <div
            className="relative bg-cover bg-center min-h-screen flex items-center justify-center text-white text-center"
            style={{ backgroundImage: `url(${heroImg})` }}
        >
            <div className="absolute inset-0 bg-black/60"></div>
            <div className="relative z-10 px-4">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    Premium Football Jerseys
                </h1>
                <p className="mb-6 text-lg">
                    Discover your favorite club and country kits.
                </p>
                <button className="bg-white text-black px-6 py-3 rounded-lg hover:bg-gray-200 transition">
                    Shop Now
                </button>
            </div>
        </div>
    );
};

export default Hero;