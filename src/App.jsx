
import React from "react";
import { Routes, Route } from "react-router-dom";
import MyBookedAppointments from "./pages/MyBookedAppointments";
import Home from "./pages/Home";
import About from "./pages/About";
import AllDoctors from "./pages/AllDoctors";
import Contact from "./pages/ContactImage1";
import Doctors from "./pages/Doctors";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Navbar from "./Components/Navbar";
import MyProfile from "./pages/MyProfile";
import MyAppointments from "./pages/MyAppointments";
import AppContextProvider from "./context/AppContext";

const App = () => {
  return (
    <AppContextProvider>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/alldoctors" element={<AllDoctors />} />
        <Route path="/allDoctors/:specialization" element={<AllDoctors />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/myprofile" element={<MyProfile />} />

        {/* My Appointments */}
        <Route path="/myappointments" element={<MyBookedAppointments />} />
        <Route path="/doctor/:docId" element={<MyAppointments />} />
        {/* Doctor Appointment */}
        <Route path="/doctor/:docId" element={<MyAppointments />} />

      </Routes>
    </AppContextProvider>
  );
};

export default App;
