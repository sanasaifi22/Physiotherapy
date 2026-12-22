
import React, { useState } from "react";
import ContactImage from "../context/assets/ContactImage.jpg";
import Footer from "../Components/Footer";

const ContactImage1 = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    message: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
    setSuccess("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.department ||
      !formData.message.trim()
    ) {
      setError("Please fill all required fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (formData.phone && !/^[0-9]{10}$/.test(formData.phone)) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    setSuccess("Your message has been submitted successfully!");

    setFormData({
      name: "",
      email: "",
      phone: "",
      department: "",
      message: "",
    });
  };

  const contactDetails = [
    {
      icon: "📞",
      title: "Call Us",
      detail: "+91 9857683423",
      subtitle: "Mon-Sat, 9 AM - 8 PM",
    },
    {
      icon: "✉️",
      title: "Email Us",
      detail: "hello@example.com",
      subtitle: "Contact us anytime",
    },
    {
      icon: "📍",
      title: "Visit Our Clinic",
      detail: "123 Health Street, Noida, UP",
      subtitle: "Mon-Sat, 9 AM - 8 PM",
    },
  ];

  return (
    <div className="w-full overflow-hidden bg-gray-50">

      {/* 1. HERO SECTION */}
      <section className="relative w-full min-h-[520px] sm:min-h-[580px] flex items-center">

        <img
          src={ContactImage}
          alt="Contact our physiotherapy clinic"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-white/40"></div>

        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-16 py-12 sm:py-16">

          <div className="max-w-7xl mx-auto">

            <p className="text-blue-700 font-semibold text-sm sm:text-base">
              GET IN TOUCH
            </p>

            <h1 className="text-gray-900 font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight mt-3">
              We're Here For
              <br />
              <span className="text-blue-700">
                Your Health
              </span>
            </h1>

            <p className="mt-5 text-gray-800 max-w-lg text-sm sm:text-base leading-7">
              Have questions about our physiotherapy services?
              Contact us. We are always happy to help you with
              your recovery journey.
            </p>

            {/* CONTACT CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8 max-w-5xl">

              {contactDetails.map((item, index) => (
                <div
                  key={index}
                  className="bg-white/95 backdrop-blur-sm p-5 rounded-2xl shadow-md border border-gray-100 hover:shadow-xl transition duration-300"
                >

                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-2xl">
                    {item.icon}
                  </div>

                  <h2 className="font-bold text-lg text-gray-900 mt-4">
                    {item.title}
                  </h2>

                  <p className="font-semibold text-gray-800 mt-2 break-words">
                    {item.detail}
                  </p>

                  <p className="text-blue-700 text-sm mt-2">
                    {item.subtitle}
                  </p>

                </div>
              ))}

            </div>

          </div>
        </div>
      </section>

      {/* 2. CONTACT FORM */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-20">

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">

          {/* LEFT CONTENT */}
          <div className="pt-2">

            <p className="text-blue-700 font-semibold text-sm sm:text-base">
              CONTACT OUR TEAM
            </p>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mt-3 leading-tight">
              Let's Talk About Your Health
            </h2>

            <p className="text-gray-600 mt-5 leading-7 text-sm sm:text-base">
              Whether you want to know about our treatments,
              need assistance or have an appointment enquiry,
              feel free to send us a message.
            </p>

            <div className="mt-8 space-y-5">

              <div className="flex gap-4 items-start">
                <span className="w-11 h-11 shrink-0 rounded-full bg-blue-100 flex items-center justify-center text-xl">
                  ✓
                </span>
                <div>
                  <h3 className="font-semibold text-gray-800">
                    Personalized Assistance
                  </h3>
                  <p className="text-gray-500 text-sm mt-1">
                    Get help with your physiotherapy enquiries.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <span className="w-11 h-11 shrink-0 rounded-full bg-blue-100 flex items-center justify-center text-xl">
                  ⏰
                </span>
                <div>
                  <h3 className="font-semibold text-gray-800">
                    Convenient Support Hours
                  </h3>
                  <p className="text-gray-500 text-sm mt-1">
                    Monday to Saturday, 9 AM - 8 PM.
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* RIGHT FORM */}
          <div className="bg-white w-full border border-gray-200 rounded-2xl p-5 sm:p-7 md:p-8 shadow-lg">

            <h2 className="text-gray-900 text-2xl sm:text-3xl font-bold">
              Send Us a Message
            </h2>

            <p className="text-gray-500 mt-2 text-sm sm:text-base">
              Fill out the form and we'll get back to you soon.
            </p>

            <form onSubmit={handleSubmit} className="mt-7">

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                    className="h-12 w-full border border-gray-300 rounded-xl px-4 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email"
                    className="h-12 w-full border border-gray-300 rounded-xl px-4 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    maxLength={10}
                    placeholder="10-digit number"
                    className="h-12 w-full border border-gray-300 rounded-xl px-4 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Choose Service *
                  </label>

                  <select
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    required
                    className="h-12 w-full border border-gray-300 rounded-xl px-4 outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  >
                    <option value="">Choose Service</option>
                    <option value="Back Pain Treatment">
                      Back Pain Treatment
                    </option>
                    <option value="Sports Rehabilitation">
                      Sports Rehabilitation
                    </option>
                    <option value="Joint Pain Therapy">
                      Joint Pain Therapy
                    </option>
                    <option value="Posture Correction">
                      Posture Correction
                    </option>
                    <option value="Physical Rehabilitation">
                      Physical Rehabilitation
                    </option>
                    <option value="Neck Pain Treatment">
                      Neck Pain Treatment
                    </option>
                  </select>
                </div>

              </div>

              <div className="mt-4">

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Message *
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Write your message here..."
                  className="w-full border border-gray-300 rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />

              </div>

              {error && (
                <p role="alert" className="text-red-600 text-sm mt-3">
                  {error}
                </p>
              )}

              {success && (
                <p role="status" className="text-green-600 text-sm mt-3">
                  {success}
                </p>
              )}

              <button
                type="submit"
                className="h-12 w-full bg-blue-700 text-white font-semibold mt-5 rounded-xl hover:bg-blue-800 transition duration-300"
              >
                Send Message
              </button>

              <p className="text-gray-400 text-xs text-center mt-4">
                * Required fields
              </p>

            </form>
          </div>

        </div>
      </section>

      {/* 3. SUPPORT SECTION */}
      <section className="px-4 sm:px-6 pb-12 sm:pb-16">

        <div className="max-w-6xl mx-auto">

          <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-blue-100 border border-blue-200 rounded-2xl p-6 sm:p-8 md:p-10">

            <div className="text-center md:text-left">

              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                Need Help Booking an Appointment?
              </h2>

              <p className="font-medium text-gray-600 mt-3 text-sm sm:text-base">
                Our support team is happy to assist you.
              </p>

            </div>

            <a
              href="tel:+919857683423"
              className="inline-block text-center w-full sm:w-auto px-8 py-3 rounded-xl bg-blue-700 text-white font-semibold hover:bg-blue-800 transition"
            >
              Contact Support
            </a>

          </div>

        </div>
      </section>

      {/* 4. FOOTER */}
      <Footer />

    </div>
  );
};

export default ContactImage1;
