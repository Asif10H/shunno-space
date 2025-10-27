import React from "react";
import TextType from "../components/TextType/TextType";
import "../components/TextType/TextType.css";
import { Link } from "react-router-dom";
import cloudhosting from "../assets/images/cloudhosting.svg";
import sharedhosting from "../assets/images/sharedhosting.svg";
import wordpresshosting from "../assets/images/wordpresshosting.svg";
import arrow from "../assets/images/arrow.svg";
import img1 from "../assets/images/img1.svg";
import shunnoSpaceFeatureImg1 from "../assets/images/img4.svg";
import shunnoSpaceFeatureImg2 from "../assets/images/img5.svg";
import shunnoSpaceFeatureImg3 from "../assets/images/img2.svg";
import shunnoSpaceFeatureImg4 from "../assets/images/img3.svg";

import supportImg from "../assets/images/support-section.webp";
import heroImg from "../assets/images/hero-img.avif";
import heroBg from "../assets/images/hero-bg.jpg";
const hostingTypes = [
  {
    id: 1,
    hostingimg: cloudhosting,
    hostingName: "Shared Hosting",
    buttonArrow: arrow,
    hostingDescription:
      "Shared Hosting The most popular hosting plan available and comes at one of the most",
    buttonText: "View Details",
  },
  {
    id: 2,
    hostingimg: wordpresshosting,
    hostingName: "Wordpress Hosting",
    buttonArrow: arrow,
    hostingDescription:
      "WordPress Hosting gives you speed and performance with a full of features.",
    buttonText: "View Details",
  },
  {
    id: 3,
    hostingimg: sharedhosting,
    hostingName: "Clout Hosting",
    buttonArrow: arrow,
    hostingDescription:
      "Earn additional revenue or support your customers with easy-to-use reseller.",
    buttonText: "View Details",
  },
];

const shunnoSpaceFeatures = [
  {
    id: 1,
    shunnoSpaceFeatureImg: shunnoSpaceFeatureImg1,
    shunnoSpaceFeatureName: "Free WHM & cPanel",
    shunnoSpaceFeatureDes:
      "We guarantee it you don't have to worry about it.  down then you losing customers",
  },
  {
    id: 2,
    shunnoSpaceFeatureImg: shunnoSpaceFeatureImg2,
    shunnoSpaceFeatureName: "Performance Optimized",
    shunnoSpaceFeatureDes:
      "If your website is slow or down then you losing customers.",
  },
  {
    id: 3,
    shunnoSpaceFeatureImg: shunnoSpaceFeatureImg3,
    shunnoSpaceFeatureName: "Super Easy to Use",
    shunnoSpaceFeatureDes:
      "Our custom control panel to use and removes the headache",
  },
  {
    id: 4,
    shunnoSpaceFeatureImg: shunnoSpaceFeatureImg4,
    shunnoSpaceFeatureName: "24/7 Expert Support",
    shunnoSpaceFeatureDes:
      "Our custom control panel to use and removes the headache",
  },
];
const Home = () => {
  return (
    <div className="lg:px-30">
      {/* hero section */}
      <div
        // className="bg-cover bg-center max-w-full"
        // style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
          <div className="lg:mt-44 m-4 space-y-6">
            <span className="inline-block text-dark font-semibold bg-[#C9CAF9] rounded-3xl px-4 py-2">
              Supercharge your website today
            </span>

            <h1 className="text-4xl lg:text-5xl text-dark font-bold leading-tight">
              <span>Premium Web Hosting</span>
              <br />
              <span>Solution for your Business</span>
            </h1>

            <div className="flex gap-4 pt-4">
              <Link className="px-8 py-3 text-white font-semibold rounded shadow-xl bg-[#6366F1] hover:bg-[#4F46E5] transition">
                Get Started
              </Link>
              <Link className="px-8 py-3 border-2 border-[#1F2937] rounded text-[#1F2937] font-semibold shadow-xl hover:bg-[#1F2937] hover:text-white transition">
                View Plan
              </Link>
            </div>
          </div>

          <div>
            <img src={heroImg} alt="" />
          </div>
        </div>
      </div>
      {/* Hosting Solution section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 m-4">
        {hostingTypes.map((hostingType) => (
          <div className="max-w-4xl mx-auto p-10 rounded-md shadow-md border-2 border-[#6366F1]">
            <div className="w-15 h-15 m-3">
              <img
                className="w-full h-full object-cover"
                src={hostingType.hostingimg}
                alt={hostingType.hostingName}
              />
            </div>
            <div className="m-3">
              <h1 className="text-xl font-bold">{hostingType.hostingName}</h1>
              <p className="mt-4 leading-7 text-sm  text-[#4C545F]">
                {hostingType.hostingDescription}
              </p>
              <div>
                <Link className="flex gap-3" to="/">
                  {hostingType.buttonText}{" "}
                  <img src={hostingType.buttonArrow} alt="" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div>
        <div className="mt-16 text-center">
          <h1 className=" text-3xl lg:text-5xl font-bold">Why ShunnoSpace</h1>
        </div>
        <div>
          {/* Hosting features section */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10 m-4">
            {shunnoSpaceFeatures.map((shunnoSpaceFeature) => (
              <div className="max-w-4xl  mx-auto p-10 rounded-md shadow-2xl border-2 border-[#6366F1]">
                <div className="w-15 h-15 m-3">
                  <img
                    className="w-full h-full object-cover"
                    src={shunnoSpaceFeature.shunnoSpaceFeatureImg}
                    alt={shunnoSpaceFeature.shunnoSpaceFeatureName}
                  />
                </div>
                <div className="m-3">
                  <h1 className="text-xl font-bold">
                    {shunnoSpaceFeature.shunnoSpaceFeatureName}
                  </h1>
                  <p className="mt-4 leading-7 text-sm  text-[#4C545F]">
                    {shunnoSpaceFeature.shunnoSpaceFeatureDes}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* support section  */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mt-10 m-4">
        <div className="max-w-4xl mt-8 p-4 mx-auto ">
          <img
            className="w-full h-90 rounded-md object-cover"
            src={supportImg}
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
                Offer various support channels such as live chat, email, phone,
                and a ticketing system.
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
    </div>
  );
};

export default Home;
