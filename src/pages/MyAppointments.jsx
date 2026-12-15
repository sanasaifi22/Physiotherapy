
import React, {
  useContext,
  useEffect,
  useState
} from "react";

import { useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import RelatedDoctor from "./RelatedDoctor";
import Footer from "../Components/Footer";

const MyAppointments = () => {

  const { docId } = useParams();
  const { doctors } = useContext(AppContext);

  const [date, setDate] = useState(new Date());
  const [docInfo, setDocInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]);
  const [slotTime, setSlotTime] = useState("");
  const [showBooking, setShowBooking] = useState(false);
  const [booking, setBooking] = useState(null);

  // Find doctor using ID
  useEffect(() => {

    const doctor = doctors.find(
      (doc) => String(doc.id) === String(docId)
    );

    setDocInfo(doctor || null);

  }, [doctors, docId]);

  // Generate available time slots
  useEffect(() => {

    if (!docInfo) return;

    const today = new Date();
    const allSlots = [];

    for (let i = 0; i < 7; i++) {

      const currentDate = new Date();
      currentDate.setDate(today.getDate() + i);

      let startTime = new Date(currentDate);
      let endTime = new Date(currentDate);

      endTime.setHours(21, 0, 0, 0);

      if (i === 0) {

        const now = new Date();

        startTime.setHours(
          Math.max(now.getHours() + 1, 10)
        );

        startTime.setMinutes(
          now.getMinutes() < 30 ? 30 : 0
        );

        if (now.getMinutes() >= 30) {
          startTime.setHours(startTime.getHours() + 1);
        }

        startTime.setSeconds(0);
        startTime.setMilliseconds(0);

      } else {

        startTime.setHours(10, 0, 0, 0);

      }

      const slots = [];

      while (startTime < endTime) {

        const formattedTime = startTime.toLocaleTimeString(
          [],
          {
            hour: "2-digit",
            minute: "2-digit"
          }
        );

        slots.push({
          datetime: new Date(startTime),
          time: formattedTime
        });

        startTime.setMinutes(
          startTime.getMinutes() + 30
        );

      }

      allSlots.push(slots);

    }

    setDocSlots(allSlots);

  }, [docInfo]);

  // Find selected date index
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const selectedDate = new Date(date);
  selectedDate.setHours(0, 0, 0, 0);

  const selectedDay = Math.round(
    (selectedDate - today) / (1000 * 60 * 60 * 24)
  );

  // Change selected date
  const handleDateChange = (newDate) => {

    setDate(newDate);
    setSlotTime("");

  };

  // Confirm appointment
  const BookingAppointment = () => {

    if (!slotTime) {
      alert("Please select an appointment time");
      return;
    }

    if (!docInfo) return;

    const bookingData = {
      id: Date.now(),
      doctorId: docInfo.id,
      doctor: docInfo.name,
      specialization: docInfo.specialization,
      image: docInfo.img,
      date: date.toDateString(),
      time: slotTime,
      status: "Confirmed"
    };

    const existingBookings = JSON.parse(
      localStorage.getItem("appointments") || "[]"
    );

    existingBookings.push(bookingData);

    localStorage.setItem(
      "appointments",
      JSON.stringify(existingBookings)
    );

    setBooking(bookingData);
    setSlotTime("");
    setShowBooking(false);

  };

  if (!docInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-500">
          Doctor not found.
        </p>
      </div>
    );
  }

  return (

    <div className="min-h-screen px-5 md:px-16 lg:px-24 py-10 bg-gray-50">

      {/* Doctor Details */}

      <div className="flex flex-col sm:flex-row gap-6">

        <img
          src={docInfo.img}
          alt={docInfo.name}
          className="bg-blue-700 rounded-lg w-full sm:max-w-72 h-72 object-cover"
        />

        <div className="flex-1 border border-gray-300 p-6 md:p-8 rounded-lg bg-white">

          <h2 className="text-2xl font-semibold">
            {docInfo.name}
          </h2>

          <p className="text-gray-600 font-medium mt-2">
            {docInfo.education} - {docInfo.specialization}
          </p>

          <p className="text-gray-500 mt-2">
            {docInfo.experience}
          </p>

          <div className="mt-5">

            <h3 className="font-semibold text-lg">
              About
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              {docInfo.about}
            </p>

          </div>

          <p className="mt-5 text-gray-700">
            Appointment Fee:
            <span className="font-semibold ml-2">
              {docInfo.fees}
            </span>
          </p>

        </div>

      </div>

      {/* Book Appointment Button */}

      {!booking && (

        <button
          onClick={() => setShowBooking(!showBooking)}
          className="mt-8 px-8 py-3 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition"
        >
          {showBooking ? "Close Booking" : "Book Appointment"}
        </button>

      )}

      {/* Booking Section */}

      {showBooking && !booking && (

        <div className="mt-8 bg-white p-6 rounded-xl shadow-sm">

          {/* Calendar */}

          <h2 className="text-xl font-semibold mb-4">
            Select Appointment Date
          </h2>

          <Calendar
            onChange={handleDateChange}
            value={date}
            minDate={new Date()}
            maxDate={new Date(
              new Date().setDate(new Date().getDate() + 6)
            )}
          />

          <p className="mt-4 text-gray-600">
            Selected Date: {date.toDateString()}
          </p>

          {/* Available Slots */}

          <h2 className="text-xl font-semibold mt-8 mb-4">
            Available Time Slots
          </h2>

          <div className="flex flex-wrap gap-3">

            {docSlots[selectedDay]?.length > 0 ? (

              docSlots[selectedDay].map((slot, index) => (

                <button
                  key={index}
                  onClick={() => setSlotTime(slot.time)}
                  className={`px-4 py-2 border rounded-full transition ${
                    slotTime === slot.time
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-gray-700 hover:border-blue-500"
                  }`}
                >
                  {slot.time}
                </button>

              ))

            ) : (

              <p className="text-gray-500">
                No slots available for this date.
              </p>

            )}

          </div>

          {/* Confirm Booking */}

          <button
            onClick={BookingAppointment}
            disabled={!slotTime}
            className="mt-8 px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400"
          >
            Confirm Booking
          </button>

        </div>

      )}

      {/* Booking Confirmation */}

      {booking && (

        <div className="mt-8 bg-white border border-green-300 p-6 rounded-xl shadow-sm">

          <h2 className="text-2xl font-bold text-green-600">
            Appointment Confirmed!
          </h2>

          <div className="flex flex-col sm:flex-row gap-5 mt-5">

            <img
              src={booking.image}
              alt={booking.doctor}
              className="w-28 h-28 rounded-lg object-cover"
            />

            <div className="space-y-2">

              <h3 className="text-lg font-semibold">
                {booking.doctor}
              </h3>

              <p>{booking.specialization}</p>

              <p>
                Date: {booking.date}
              </p>

              <p>
                Time: {booking.time}
              </p>

              <p className="text-green-600 font-semibold">
                Status: {booking.status}
              </p>

            </div>

          </div>

          <button
            onClick={() => setBooking(null)}
            className="mt-6 px-6 py-2 bg-sky-500 text-white rounded-lg"
          >
            Book Another Appointment
          </button>

        </div>

      )}

      {/* Related Doctors */}

      <div className="mt-16">

        <RelatedDoctor
          docId={docId}
          specialization={docInfo.specialization}
        />

      </div>
<Footer/>
    </div>

  );

};

export default MyAppointments;
