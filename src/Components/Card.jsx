import React from "react";

const Card = ({ title, price }) => {
    return (
        <div className="bg-white shadow-md rounded-xl p-4 hover:scale-105 transition">
            <div className="h-40 bg-gray-200 rounded-lg mb-4"></div>
            <h2 className="text-lg font-semibold">{title}</h2>
            <p className="text-gray-600">${price}</p>
            <button className="mt-3 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800">
                Add to Cart
            </button>
        </div>
    );
};

export default Card;