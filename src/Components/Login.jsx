import React from "react";

const Login = () => {
    return (
        <div className="flex justify-center items-center min-h-screen">
            <div className="bg-white shadow-lg p-8 rounded-xl w-80">
                <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

                <input
                    type="email"
                    placeholder="Email"
                    className="w-full mb-4 px-4 py-2 border rounded-lg"
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full mb-4 px-4 py-2 border rounded-lg"
                />

                <button className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800">
                    Login
                </button>
            </div>
        </div>
    );
};

export default Login;