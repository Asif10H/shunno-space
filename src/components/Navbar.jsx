import React, { useState } from "react";
import { Link } from "react-router-dom";
import Hamburger from "hamburger-react";

const Navbar = () => {
    const [isOpen, setOpen] = useState(false);

    return (
        <div className="lg:px-30 flex items-center justify-between px-6 py-4 shadow-md bg-white">
            <div>
                <Link className="text-3xl font-bold" to="/">
                    Shunno Space
                </Link>
            </div>

            <ul className="hidden lg:flex space-x-6">
                <Link className="font-semibold hover:text-blue-600" to="/">
                    Home
                </Link>
                <Link className="font-semibold hover:text-blue-600" to="/hosting">
                    Hosting
                </Link>
                <Link className="font-semibold hover:text-blue-600" to="/domain">
                    Domain
                </Link>
                <Link className="font-semibold hover:text-blue-600" to="/about">
                    About
                </Link>
                <Link className="font-semibold hover:text-blue-600" to="/contact">
                    Contact
                </Link>
            </ul>

    
            <div className="hidden lg:flex space-x-4">
                <Link className="py-2 font-semibold hover:text-blue-600" to="/auth">
                    Login
                </Link>
                <Link
                    className="px-5 py-2 font-semibold rounded text-white bg-blue-700 hover:bg-blue-800"
                    to="/auth"
                >
                    Sign up
                </Link>
            </div>

            <div className="lg:hidden">
                <Hamburger toggled={isOpen} toggle={setOpen} />
            </div>

            {isOpen && (
                <div className="absolute top-16 left-0 w-full bg-white shadow-lg flex flex-col items-start space-y-4 px-4 py-4 lg:hidden">
                    <Link className="font-semibold hover:text-blue-600" to="/" onClick={() => setOpen(false)}>
                        Home
                    </Link>
                    <Link className="font-semibold hover:text-blue-600" to="/hosting" onClick={() => setOpen(false)}>
                        Hosting
                    </Link>
                    <Link className="font-semibold hover:text-blue-600" to="/domain" onClick={() => setOpen(false)}>
                        Domain
                    </Link>
                    <Link className="font-semibold hover:text-blue-600" to="/about" onClick={() => setOpen(false)}>
                        About
                    </Link>
                    <Link className="font-semibold hover:text-blue-600" to="/contact" onClick={() => setOpen(false)}>
                        Contact
                    </Link>

                    <Link className="font-semibold hover:text-blue-600" to="/auth" onClick={() => setOpen(false)}>
                        Login
                    </Link>
                    <Link
                        className="px-5 py-2 font-semibold rounded text-white bg-blue-700 hover:bg-blue-800"
                        to="/auth"
                        onClick={() => setOpen(false)}
                    >
                        Sign up
                    </Link>
                </div>
            )}
        </div>
    );
};

export default Navbar;
