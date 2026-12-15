
import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const RelatedDoctor = ({ docId }) => {
  const { doctors } = useContext(AppContext);
  const navigate = useNavigate();

  // Current doctor ko chhodkar baaki sabhi doctors
  const relatedDoctors = doctors.filter(
    (doc) => String(doc.id) !== String(docId)
  );

  return (
    <div className="mt-16 mb-12 px-4 sm:px-8">

      {/* Heading */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-semibold text-gray-800">
          Related Doctors
        </h2>

        <p className="text-gray-500 mt-2">
          Explore other doctors and book your appointment.
        </p>
      </div>

      {/* Doctors List */}
      {relatedDoctors.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">

          {relatedDoctors.map((item) => (
            <div
              key={item.id}
              onClick={() => navigate(`/doctor/${item.id}`)}
              className="border border-gray-200 rounded-xl overflow-hidden cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white"
            >
              {/* Doctor Image */}
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-52 object-cover bg-gray-100"
              />

              {/* Doctor Details */}
              <div className="p-4">

                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <p className="text-sm text-green-600">
                    Available
                  </p>
                </div>

                <h3 className="text-lg font-semibold text-gray-800">
                  {item.name}
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  {item.specialization}
                </p>

                <p className="text-sm text-gray-500 mt-1">
                  {item.experience}
                </p>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/doctor/${item.id}`);
                  }}
                  className="w-full mt-4 bg-blue-400 text-white py-2 rounded-lg hover:bg-green-700 transition"
                >
                  Book Appointment
                </button>

              </div>
            </div>
          ))}

        </div>
      ) : (
        <p className="text-center text-gray-500 mt-8">
          No other doctors available.
        </p>
      )}

    </div>
  );
};

export default RelatedDoctor;
