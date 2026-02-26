import React from "react";
import Hero from "../components/Hero";
import Card from "../components/Card";

const Home = () => {
    return (
        <>
            <Hero />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-10">
                <Card title="Real Madrid Jersey" price="120" />
                <Card title="Barcelona Jersey" price="110" />
                <Card title="Manchester United Jersey" price="100" />
            </div>
        </>
    );
};

export default Home;