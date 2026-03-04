import React from "react";

const Card = ({ title, price, image }) => {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
            <img
                src={image}
                alt={title}
                className="w-full h-70 object-cover"
            />
            <div className="p-4 text-center">
                <h2 className="text-lg font-semibold mb-2">{title}</h2>
                <p className="text-gray-600 mb-4">NPR. {price}</p>
                <button className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800">
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

export default Card;