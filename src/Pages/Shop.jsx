import React from "react";
import Card from "../components/Card";

const Shop = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-10">
            <Card title="PSG Jersey" price="130" />
            <Card title="Chelsea Jersey" price="115" />
            <Card title="Arsenal Jersey" price="105" />
            <Card title="Bayern Jersey" price="125" />
        </div>
    );
};

export default Shop;