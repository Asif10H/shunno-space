import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <div className="bg-[#364153] text-white">
            <div className="flex items-center justify-between">
                <div className="grid grid-cols-2 lg:grid-cols-4 space-y-6">
                    <div className="m-4">
                        <h1 className="text-3xl font-bold">Shunno Space</h1>
                        <p className="text-gray-400 pt-2">
                            Premium web hosting solutions with blazing fast speed and reliable
                            performance.
                        </p>
                    </div>

                    <div className="m-4">
                        <h1 className="text-3xl font-bold pb-2">Services</h1>
                        <ul className="space-y-4 text-gray-400 ">
                            <li> <Link>Web Hosting</Link></li>
                            <li> <Link>Web Hosting</Link></li>
                            <li><Link>Dedicated Server</Link></li>
                            <li><Link>Domain Name</Link></li>
                        </ul>
                    </div>
                    <div className="m-4">
                        <h1 className="text-3xl font-bold pb-2">Company</h1>
                        <ul className="space-y-4 text-gray-400">
                            <li>
                                <Link>About us</Link>
                            </li>
                            <li>
                                <Link>Blog</Link>
                            </li>
                            <li>
                                <Link>Careers</Link>
                            </li>
                            <li>
                                <Link>Press</Link>
                            </li>
                        </ul>
                    </div>
                    <div className="m-4">
                        <h1 className="text-3xl font-bold pb-2">Support</h1>
                        <ul className="space-y-4 text-gray-400">
                            <li>
                                <Link>Help Center</Link>
                            </li>
                            <li>
                                <Link>Contact</Link>
                            </li>
                            <li>
                                <Link>Privacy Policy</Link>
                            </li>
                            <li>
                                <Link>Term of Service</Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;
