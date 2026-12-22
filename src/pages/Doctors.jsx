
import React from "react";
// import { Doctor } from "../assets/assets";
import { Doctor } from "../context/assets/assets.js";
import { useNavigate } from "react-router-dom";
import Footer from "../Components/Footer";
const Doctors = () => {
  const navigate = useNavigate();

  return (
    <div>
      <div className="px-10">
        <h1 className="font-bold text-3xl mt-10">
          4687 doctors available in Banglore
        </h1>

        <p className="mt-2">
          Book appointments with minimum wait-time & verified doctor details
        </p>

        <hr className="mt-5 text-gray-400" />

        {Doctor.map((item, index) => (
          <div
            key={index}
            className="flex justify-between items-center mt-8 border-b pb-6 hover:shadow-md transition duration-300 p-4 rounded-lg"
          >
            {/* LEFT SIDE */}
            <div className="flex items-center gap-6">
              
              {/* Image + Logo */}
              <div className="flex flex-col items-center">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-32 h-32 rounded-full object-cover"
                />

                <div className="mt-2 px-4 py-1 text-blue-700 rounded-full text-2xl font-bold">
                  LOGOIPSIUM
                </div>
              </div>

              {/* Doctor Details */}
              <div>
                <h1 className="text-sky-500 font-semibold text-lg">
                  {item.name}
                </h1>

                <p className="text-gray-500">{item.education}</p>
                <p className="text-gray-400">{item.specialization}</p>
                <p>{item.contact}</p>
                <p>{item.email}</p>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="text-center">
              <p className="text-green-600 mb-3">Available Today</p>

              <button
                onClick={() => navigate("/MyAppointments")}
                className="h-12 w-56 text-white bg-sky-500 rounded-xl hover:bg-sky-600 transition"
              >
                Book Clinic Visit
                <p className="text-xs">No Booking Fee</p>
              </button>
            </div>
          </div>
        ))}
      </div>
      <Footer/>
    </div>
  );
};

export default Doctors;