import React from "react";
import aboutImg from "../assets/images/about.webp";
import team1 from "../assets/images/team1.jpg";
import team2 from "../assets/images/team2.avif";
import team3 from "../assets/images/team3.avif";

const teamMember = [
  {
    id: 1,
    name: "Mahabub Elahi",
    role: "CEO",
    image: team1,
  },
  {
    id: 2,
    name: "Foiez Rayhan",
    role: "Full-Stack Developer",
    image: team2,
  },
  {
    id: 3,
    name: "Md Faisal",
    role: "DevOps Engineer",
    image: team3,
  },
   {
    id: 1,
    name: "Mahabub Elahi",
    role: "CEO",
    image: team1,
  },
  {
    id: 2,
    name: "Foiez Rayhan",
    role: "Full-Stack Developer",
    image: team2,
  },
  {
    id: 3,
    name: "Md Faisal",
    role: "DevOps Engineer",
    image: team3,
  },
   {
    id: 3,
    name: "Md Faisal",
    role: "DevOps Engineer",
    image: team3,
  },
];

const About = () => {
  return (
    <div className="lg:px-30">
      <div className="mt-16 text-center">
        <h1 className="mb-4 text-4xl lg:text-5xl font-bold">
          About Shunno Space
        </h1>
        <p className="mt-4 leading-7 text-xl  text-[#4C545F]">
          Learn about our story and mission to provide the best hosting
          experience
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 mt-10 mx-4">
        <div className="">
          <h2 className="text-3xl font-bold mb-6">Our Story</h2>
          <p className="leading-7 text-xl">
            Founded in 2010, Elithost started with a simple mission: to make web
            hosting accessible, reliable, and affordable for everyone.
            <p className="leading-7 text-xl mt-5">
              What began as a small startup with a single server has grown into
              a global hosting provider with data centers around the world and
              thousands of satisfied customers.{" "}
            </p>
            <p className="leading-7 text-xl mt-5">
              {" "}
              Today, we continue to innovate and expand our services while
              maintaining the personal touch that sets us apart from larger
              corporations.
            </p>
          </p>
        </div>
        <div>
          <img src={aboutImg} alt="" />
        </div>
      </div>

      <div>
        <h1 className="mt-12 text-4xl lg:text-5xl font-bold text-center">
          Part of our team
        </h1>
        <p className="mt-4 mb-12 leading-7 text-xl text-center text-[#4C545F]">
          Over the last 19 years, Site Ground has grown to more than A <br />
          considerable number of our people started working
        </p>
      </div>

      <div className="mb-16 max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {teamMember.map((member) => (
          <div key={member.id} className="w-full shadow rounded-2xl">
            <img
              className="w-full h-80 object-cover"
              src={member.image}
              alt={member.name}
            />
            <div className="text-center p-8">
              <h3 className="text-2xl font-bold">{member.name}</h3>
              <p className="font-bold text-[#797F87]">{member.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
