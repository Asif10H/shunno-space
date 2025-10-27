import React from "react";
import hosting1 from "../assets/images/hosting-1.webp";
import hosting2 from "../assets/images/hosting-2.webp";
import img1 from "../assets/images/img1.svg";
const Hosting = () => {
  return (
    <div className="lg:px-30">
      <div className="text-center p-8">
        <h1 className="font-bold text-4xl mt-10">Web Hosting Solution</h1>
        <p className="mb-4">
          Find the perfect hosting plan for your website needs
        </p>
      </div>
      <div className="">
        {/* support section  */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mt-10 m-4">
          <div className="mt-10">
            <h1 className="text-4xl font-bold">
              24/7 Support for Your <br /> Success
            </h1>
            <ul className="mt-4 space-y-3">
              <li className="flex gap-2">
                <img className="w-5 h-5 object-contain" src={img1} alt="" />
                <span>
                  Ensure support is available 24/7, including weekends and
                  holidays.
                </span>
              </li>
              <li className="flex items-center gap-2">
                <img className="w-5 h-5 object-contain" src={img1} alt="" />
                <span>
                  Implement a CDN to deliver content quickly to users worldwide.
                </span>
              </li>
              <li className="flex items-center gap-2">
                <img className="w-5 h-5 object-contain" src={img1} alt="" />
                <span>
                  Offer various support channels such as live chat, email,
                  phone, and a ticketing system.
                </span>
              </li>
              <li className="flex items-center gap-2">
                <img className="w-5 h-5 object-contain" src={img1} alt="" />
                <span>
                  Aim for rapid response times to customer inquiries to minimize
                  downtime and frustration.
                </span>
              </li>
            </ul>
          </div>
          <div className="max-w-4xl mt-8 p-4 mx-auto ">
            <img
              className="w-full h-90 rounded-md object-cover"
              src={hosting1}
              alt=""
            />
          </div>
        </div>

        {/* support section  */}
        <div className="grid grid-cols-1  lg:grid-cols-2 gap-6 mt-10 m-4">
          <div className="max-w-4xl mt-8 p-4 mx-auto ">
            <img
              className="w-full h-90 rounded-md object-cover"
              src={hosting2}
              alt=""
            />
          </div>
          <div className="mt-10">
            <h1 className="text-4xl font-bold">
              24/7 Support for Your <br /> Success
            </h1>
            <ul className="mt-4 space-y-3">
              <li className="flex gap-2">
                <img className="w-5 h-5 object-contain" src={img1} alt="" />
                <span>
                  Ensure support is available 24/7, including weekends and
                  holidays.
                </span>
              </li>
              <li className="flex items-center gap-2">
                <img className="w-5 h-5 object-contain" src={img1} alt="" />
                <span>
                  Implement a CDN to deliver content quickly to users worldwide.
                </span>
              </li>
              <li className="flex items-center gap-2">
                <img className="w-5 h-5 object-contain" src={img1} alt="" />
                <span>
                  Offer various support channels such as live chat, email,
                  phone, and a ticketing system.
                </span>
              </li>
              <li className="flex items-center gap-2">
                <img className="w-5 h-5 object-contain" src={img1} alt="" />
                <span>
                  Aim for rapid response times to customer inquiries to minimize
                  downtime and frustration.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* support section  */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mt-10 m-4">
          <div className="mt-10">
            <h1 className="text-4xl font-bold">
              24/7 Support for Your <br /> Success
            </h1>
            <ul className="mt-4 space-y-3">
              <li className="flex gap-2">
                <img className="w-5 h-5 object-contain" src={img1} alt="" />
                <span>
                  Ensure support is available 24/7, including weekends and
                  holidays.
                </span>
              </li>
              <li className="flex items-center gap-2">
                <img className="w-5 h-5 object-contain" src={img1} alt="" />
                <span>
                  Implement a CDN to deliver content quickly to users worldwide.
                </span>
              </li>
              <li className="flex items-center gap-2">
                <img className="w-5 h-5 object-contain" src={img1} alt="" />
                <span>
                  Offer various support channels such as live chat, email,
                  phone, and a ticketing system.
                </span>
              </li>
              <li className="flex items-center gap-2">
                <img className="w-5 h-5 object-contain" src={img1} alt="" />
                <span>
                  Aim for rapid response times to customer inquiries to minimize
                  downtime and frustration.
                </span>
              </li>
            </ul>
          </div>
          <div className="max-w-4xl mt-8 p-4 mx-auto ">
            <img
              className="w-full h-90 rounded-md object-cover"
              src={hosting1}
              alt=""
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hosting;
