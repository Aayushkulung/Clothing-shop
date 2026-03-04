import React from "react";
import Card from "../components/Card";

import BayernImg from "../assets/shop/by.webp";
import ChelseaImg from "../assets/shop/Chelsea.webp";
import PsgImg from "../assets/shop/Psg.webp";
import ArsenalImg from "../assets/shop/arsenal.webp";

const Shop = () => {
    return (
        <div className="bg-gray-100 min-h-screen p-10">

            <h1 className="text-3xl font-bold mb-8 text-center">
                Shop Jerseys
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

                <Card
                    title="PSG Jersey"
                    price="130"
                    image={PsgImg}
                />

                <Card
                    title="Chelsea Jersey" price="115"
                    image={ChelseaImg}
                />

                <Card
                    title="Arsenal Jersey"
                    price="105"
                    image={ArsenalImg}
                />

                <Card
                    title="Bayern Munich Jersey"
                    price="125"
                    image={BayernImg}
                />

            </div>
        </div>
    );
};

export default Shop;