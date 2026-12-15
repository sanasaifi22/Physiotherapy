
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const MyBookedAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const savedAppointments = JSON.parse(
      localStorage.getItem("appointments") || "[]"
    );

    setAppointments(savedAppointments);
  }, []);

  const cancelAppointment = (id) => {
    const updatedAppointments = appointments.filter(
      (item) => item.id !== id
    );

    localStorage.setItem(
      "appointments",
      JSON.stringify(updatedAppointments)
    );

    setAppointments(updatedAppointments);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-5 md:px-16 py-10">

      <h1 className="text-3xl font-semibold text-gray-800 mb-2">
        My Appointments
      </h1>

      <p className="text-gray-500 mb-8">
        View and manage your booked appointments.
      </p>

      {appointments.length > 0 ? (
        <div className="space-y-5">

          {appointments.map((item) => (
            <div
              key={item.id}
              className="bg-white border rounded-xl p-5 shadow-sm flex flex-col sm:flex-row gap-5"
            >
              <img
                src={item.image}
                alt={item.doctor}
                className="w-full sm:w-36 h-36 object-cover rounded-lg"
              />

              <div className="flex-1">
                <h2 className="text-xl font-semibold">
                  {item.doctor}
                </h2>

                <p className="text-gray-500 mt-1">
                  {item.specialization}
                </p>

                <p className="mt-3">
                  Date: {item.date}
                </p>

                <p>
                  Time: {item.time}
                </p>

                <p className="text-green-600 font-medium mt-2">
                  Status: {item.status}
                </p>

                <div className="flex flex-wrap gap-3 mt-4">
                  <button
                    onClick={() => navigate(`/doctor/${item.doctorId}`)}
                    className="px-5 py-2 border border-blue-500 text-blue-600 rounded-lg hover:bg-blue-50"
                  >
                    View Doctor
                  </button>

                  <button
                    onClick={() => cancelAppointment(item.id)}
                    className="px-5 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                  >
                    Cancel Appointment
                  </button>
                </div>
              </div>
            </div>
          ))}

        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-xl border">
          <h2 className="text-xl font-semibold text-gray-700">
            No Appointments Found
          </h2>

          <p className="text-gray-500 mt-2">
            You have not booked any appointments yet.
          </p>

          <button
            onClick={() => navigate("/alldoctors")}
            className="mt-5 px-6 py-3 bg-blue-600 text-white rounded-lg"
          >
            Book Appointment
          </button>
        </div>
      )}

    </div>
  );
};

export default MyBookedAppointments;
