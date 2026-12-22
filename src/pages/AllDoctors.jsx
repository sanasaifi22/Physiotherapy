
import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import images from "../context/assets/images.jpg";
import security from "../context/assets/security.png";
import { securityIcons } from "../context/assets/assets";
import Appointments from "../context/assets/Appointments.mp4";

import Footer from "../Components/Footer";
import { AppContext } from "../context/AppContext";

const AllDoctors = () => {
  const { specialization } = useParams();
  const { doctors = [] } = useContext(AppContext);
  const navigate = useNavigate();

  const [filterdoc, setFilterdoc] = useState([]);
  const [locationFilter, setLocationFilter] = useState("");
  const [specializationFilter, setSpecializationFilter] = useState(
    specialization || ""
  );

  // Update specialization when URL changes
  useEffect(() => {
    setSpecializationFilter(specialization || "");
  }, [specialization]);

  // Filter doctors
  useEffect(() => {
    let filtered = [...doctors];

    if (specializationFilter) {
      filtered = filtered.filter(
        (doc) =>
          doc.specialization?.toLowerCase() ===
          specializationFilter.toLowerCase()
      );
    }

    if (locationFilter) {
      filtered = filtered.filter(
        (doc) =>
          doc.location?.toLowerCase() === locationFilter.toLowerCase()
      );
    }

    setFilterdoc(filtered);
  }, [doctors, specializationFilter, locationFilter]);

  // Handle specialization change
  const handleSpecializationChange = (value) => {
    setSpecializationFilter(value);

    if (value) {
      navigate(`/allDoctors/${encodeURIComponent(value)}`);
    } else {
      navigate("/allDoctors");
    }
  };

  // Reset filters
  const clearFilters = () => {
    setLocationFilter("");
    setSpecializationFilter("");
    navigate("/allDoctors");
  };

  return (
    <div className="w-full bg-white">

      {/* HERO SECTION */}
      <section className="relative min-h-[380px] flex items-center justify-center">
        <img
          src={images}
          alt="Healthcare banner"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 text-center px-4">
          <h1 className="text-white text-3xl md:text-5xl font-bold">
            Your Home for Health
          </h1>

          <p className="text-white text-lg md:text-2xl mt-4 font-medium">
            Find and Book Your Doctor
          </p>
        </div>

        {/* FILTER SECTION */}
        <div className="absolute z-20 left-1/2 -translate-x-1/2 bottom-[-75px] bg-white flex flex-col sm:flex-row gap-4 p-5 rounded-xl shadow-lg w-[90%] max-w-3xl">

          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="border border-gray-300 p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            <option value="">All Locations</option>
            <option value="Chennai">Chennai</option>
            <option value="Delhi">Delhi</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Noida">Noida</option>
          </select>

          <select
  value={specializationFilter}
  onChange={(e) => handleSpecializationChange(e.target.value)}
  className="border border-gray-300 p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-sky-500"
>
  <option value="">All Treatments</option>
  <option value="Back Pain Treatment">Back Pain Treatment</option>
  <option value="Neck Pain Treatment">Neck Pain Treatment</option>
  <option value="Sports Injury">Sports Injury</option>
  <option value="Joint Pain Therapy">Joint Pain Therapy</option>
  <option value="Posture Correction">Posture Correction</option>
  <option value="Physical Rehabilitation">Physical Rehabilitation</option>
</select>

          <button
            onClick={clearFilters}
            className="bg-gray-100 text-gray-700 px-5 py-3 rounded-lg hover:bg-gray-200 transition whitespace-nowrap"
          >
            Clear Filters
          </button>
        </div>
      </section>

      {/* DOCTORS LIST */}
      <section className="px-5 md:px-16 lg:px-24 pt-32 pb-16">

        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
              Available Doctors
            </h2>

            <p className="text-gray-500 mt-2">
              {filterdoc.length} doctors found
            </p>
          </div>
        </div>

        {filterdoc.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">

            {filterdoc.map((doc) => (
              <div
                key={doc.id}
                onClick={() => navigate(`/doctor/${doc.id}`)}
                className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 cursor-pointer"
              >
                <img
                  src={doc.img}
                  alt={doc.name || "Doctor"}
                  className="w-full h-52 object-cover"
                />

                <div className="p-5">

                  <h3 className="text-lg font-bold text-gray-800">
                    {doc.name}
                  </h3>

                  <p className="text-sky-600 font-medium mt-2">
                    {doc.specialization}
                  </p>

                  <p className="text-sm text-gray-500 mt-2">
                    <span className="font-semibold">Location:</span>{" "}
                    {doc.location || "Not specified"}
                  </p>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/doctor/${doc.id}`);
                    }}
                    className="mt-5 bg-sky-600 text-white px-4 py-3 rounded-lg w-full font-semibold hover:bg-sky-700 transition"
                  >
                    Book Appointment
                  </button>

                </div>
              </div>
            ))}

          </div>
        ) : (
          <div className="text-center py-16">
            <h3 className="text-xl font-semibold text-gray-700">
              No Doctors Found
            </h3>

            <p className="text-gray-500 mt-3">
              No doctors are available for the selected filters.
            </p>

            <button
              onClick={clearFilters}
              className="mt-6 bg-sky-600 text-white px-6 py-3 rounded-lg hover:bg-sky-700"
            >
              View All Doctors
            </button>
          </div>
        )}
      </section>

      {/* SECURITY SECTION */}
      <section className="py-16 bg-gray-50">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 px-5 md:px-16 lg:px-24">

          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-800">
              Safety of Your Data Is Our
            </h2>

            <h2 className="text-4xl md:text-5xl font-bold mt-2 text-sky-600">
              Top Priority.
            </h2>

            <div className="mt-8 space-y-3 text-gray-600">
              <p>✔ Multi-level security checks</p>
              <p>✔ Multiple data backups</p>
              <p>✔ Data privacy protection</p>
            </div>

            <div className="flex flex-wrap gap-8 mt-10">
              {securityIcons.map((item, index) => (
                <div key={index} className="flex flex-col items-center text-center">
                  <img
                    src={item.img}
                    alt="Security feature"
                    className="h-12 w-12 object-contain"
                  />

                  <p className="text-sm mt-2 font-medium">
                    {item.para}
                  </p>

                  <p className="text-sm text-gray-500">
                    {item.para1}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <img
              src={security}
              alt="Data security"
              className="w-64 h-56 object-contain"
            />
          </div>
        </div>
      </section>

      {/* VIDEO SECTION */}
      <section className="py-16">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 px-5 md:px-16 lg:px-24">

          <div>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 leading-snug">
              Instant Appointment with <br />
              Doctors <span className="font-bold">Guaranteed.</span>
            </h2>

            <div className="mt-8 space-y-3 text-gray-600">
              <p>✔ Verified doctors</p>
              <p>✔ Patient-focused healthcare</p>
              <p>✔ Convenient appointment booking</p>
            </div>

            <Link
              to="/allDoctors"
              className="inline-block mt-7 text-white px-6 py-3 bg-sky-600 rounded-lg hover:bg-sky-700 transition"
            >
              Find the Right Doctor
            </Link>
          </div>

          <div className="w-full max-w-sm">
            <video
              src={Appointments}
              controls
              loop
              muted
              playsInline
              className="w-full h-72 rounded-xl shadow-lg object-cover"
            />
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AllDoctors;
