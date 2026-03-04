import React from "react";
import Hero from "../components/Hero";
import Card from "../components/Card";
import RL from "../assets/home/RL.jpg";
import MU from "../assets/home/MU.jpg";
import liver from "../assets/home/liver.jpg";
import BC from "../assets/home/bc.jpg";
import acml from "../assets/home/acml.webp";
import muaig from "../assets/home/muaig.webp";
import rmbwin from "../assets/home/rmbwin.webp";
import Bayern from "../assets/home/Bayern Munich.webp";
import LVFC from "../assets/home/LVFC.webp";

const Home = () => {
    return (
        <>
            <Hero />
            <div className="text-4xl font-bold px-10 mt-4">product</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-10">
                <Card title="Real Madrid Jersey" price="1200" image={RL} />
                <Card title="Barcelona Jersey" price="1100" image={BC} />
                <Card title="Manchester United Jersey" price="100" image={MU} />
                <Card title="liverpool fc" price="1500" image={liver} />
                <Card title="Manchester United(black)" price="1499" image={muaig} />
                <Card title="Real Madrid(2013)" price="1999" image={rmbwin} />
                <Card title="AC Milan(Kaka 2010)" price="2000" image={acml} />
                <Card title="Bayern Munich" price="1500" image={Bayern} />
                <Card title="Liverpool 2009-10(away)" price="1500" image={LVFC} />

            </div>
        </>
    );
};

export default Home;