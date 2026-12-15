
import React from "react";
import { Link } from "react-router-dom";

import profile from "../assets/profile.jpg";
import jointpain from "../assets/jointpain.jpg";
import Neckpain from "../assets/Neckpain.jpg";
import posture from "../assets/posture.jpg";
import physical from "../assets/physical.jpg";
import sports from "../assets/sports.jpg";
import Backpain from "../assets/Backpain.jpg";

import ManualTherapy from "../assets/ManualTherapy.jpg";
import ExerciseTherapy from "../assets/ExerciseTherapy.jpg";
import ElectroThearpy from "../assets/ElectroThearpy.jpg";
import PostureCorrection from "../assets/PostureCorrection.jpg";

import physsiotheraist from "../assets/physsiotheraist.jpg";
import physiotherapist2 from "../assets/physiotherapist2.jpg";
import physiotherapist3 from "../assets/physiotherapist3.jpg";

import Aboutus1 from "../assets/Aboutus1.jpg";
import star from "../assets/star.jpg";

import Footer from "../Components/Footer";

const Home = () => {

  // OUR SERVICES
  const services = [
    {
      title: "Back Pain Treatment",
      image: Backpain,
      description:
        "Relief from back pain with personalized physiotherapy treatment.",
    },
    {
      title: "Neck Pain Treatment",
      image: Neckpain,
      description:
        "Treatment to reduce neck stiffness and discomfort.",
    },
    {
      title: "Sports Injury",
      image: sports,
      description:
        "Recovery and rehabilitation support for sports injuries.",
    },
    {
      title: "Joint Pain Therapy",
      image: jointpain,
      description:
        "Improve joint movement and reduce joint discomfort.",
    },
    {
      title: "Posture Correction",
      image: posture,
      description:
        "Improve your posture with guided physiotherapy exercises.",
    },
    {
      title: "Physical Rehabilitation",
      image: physical,
      description:
        "Personalized rehabilitation exercises to support recovery.",
    },
  ];

  // TREATMENT APPROACHES
  const approaches = [
    {
      title: "Manual Therapy",
      image: ManualTherapy,
      description:
        "Hands-on techniques to improve movement and reduce discomfort.",
    },
    {
      title: "Exercise Therapy",
      image: ExerciseTherapy,
      description:
        "Guided exercises to improve strength, flexibility and mobility.",
    },
    {
      title: "Electrotherapy",
      image: ElectroThearpy,
      description:
        "Therapeutic techniques used as part of a suitable treatment plan.",
    },
    {
      title: "Posture Correction",
      image: PostureCorrection,
      description:
        "Exercises and guidance to help improve body posture.",
    },
  ];

  // PHYSIOTHERAPISTS
  const experts = [
    {
      name: "Physiotherapist 1",
      role: "Musculoskeletal Care",
      image: physsiotheraist,
    },
    {
      name: "Physiotherapist 2",
      role: "Sports Rehabilitation",
      image: physiotherapist2,
    },
    {
      name: "Physiotherapist 3",
      role: "Physical Rehabilitation",
      image: physiotherapist3,
    },
  ];

  // PATIENT TESTIMONIALS
  const testimonials = [
    {
      name: "Patient 1",
      treatment: "Back Pain Treatment",
      review:
        "The clinic provides a comfortable environment and helpful guidance throughout the treatment.",
    },
    {
      name: "Patient 2",
      treatment: "Sports Rehabilitation",
      review:
        "I liked the personalized approach and the clear explanation of exercises.",
    },
    {
      name: "Patient 3",
      treatment: "Posture Correction",
      review:
        "The team was supportive and made my rehabilitation experience comfortable.",
    },
  ];

  return (
    <div className="w-full overflow-hidden bg-white">

      {/* 1. HERO SECTION */}
      <section className="relative flex min-h-[500px] md:min-h-[600px] items-center">

        <img
          src={profile}
          alt="Physiotherapy and rehabilitation care"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-black/55"></div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-20 py-16 md:py-24">

          <div className="max-w-3xl">

            <p className="text-blue-200 font-semibold text-sm sm:text-base md:text-lg mb-4">
              WELCOME TO OUR PHYSIOTHERAPY CENTER
            </p>

            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Your Journey to Better Movement Starts Here
            </h1>

            <p className="text-white text-sm sm:text-base md:text-lg mt-5 md:mt-6 leading-7 max-w-2xl">
              Get personalized physiotherapy and rehabilitation care
              to improve mobility, build strength and support a healthier life.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8">

              <Link
                to="/contact"
                className="text-center bg-violet-700 text-white px-6 sm:px-7 py-3 rounded-lg font-semibold hover:bg-violet-800 transition"
              >
                Book Appointment
              </Link>

              <Link
                to="/about"
                className="text-center border-2 border-white text-white px-6 sm:px-7 py-3 rounded-lg font-semibold hover:bg-white hover:text-violet-700 transition"
              >
                Learn More
              </Link>

            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT OUR CENTER */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10">

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">

          <div>

            <p className="text-violet-700 font-semibold text-sm sm:text-base mb-3">
              ABOUT OUR CENTER
            </p>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 leading-tight">
              Helping You Move Better and Live Healthier
            </h2>

            <p className="text-gray-600 mt-5 leading-7 sm:leading-8 text-sm sm:text-base">
              Our physiotherapy center focuses on patient-centered care
              and rehabilitation support. We aim to help individuals
              improve mobility, manage physical discomfort and build
              strength through suitable treatment approaches.
            </p>

            <p className="text-gray-600 mt-4 leading-7 sm:leading-8 text-sm sm:text-base">
              We believe every patient deserves attention, guidance
              and a treatment plan according to their individual needs.
            </p>

            <Link
              to="/about"
              className="inline-block mt-6 bg-violet-700 text-white px-7 py-3 rounded-lg hover:bg-violet-800 transition"
            >
              Read More
            </Link>

          </div>

          <div>

            <img
              src={Aboutus1}
              alt="Our physiotherapy center"
              loading="lazy"
              className="w-full h-64 sm:h-80 md:h-[380px] object-cover rounded-2xl shadow-lg"
            />

          </div>

        </div>
      </section>

      {/* 3. OUR SERVICES */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10 bg-gray-50">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-10">

            <p className="text-violet-700 font-semibold text-sm sm:text-base">
              WHAT WE OFFER
            </p>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mt-3">
              Our Services
            </h2>

            <p className="text-gray-600 mt-3 text-sm sm:text-base">
              We provide personalized physiotherapy treatments.
            </p>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">

            {services.map((service, index) => (

              <div
                key={index}
                className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
              >

                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="w-full h-52 sm:h-56 object-cover"
                />

                <div className="p-5">

                  <h3 className="text-lg sm:text-xl font-semibold text-violet-800">
                    {service.title}
                  </h3>

                  <p className="text-gray-600 mt-2 leading-6 text-sm sm:text-base">
                    {service.description}
                  </p>

                </div>

              </div>

            ))}

          </div>
        </div>
      </section>

      {/* 4. TREATMENT APPROACHES */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10 bg-white">

        <div className="max-w-7xl mx-auto">

          <div className="text-center">

            <p className="text-violet-700 font-semibold text-sm sm:text-base">
              OUR APPROACH
            </p>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mt-3">
              Treatment Approaches
            </h2>

            <p className="text-gray-600 mt-4 text-sm sm:text-base">
              We focus on suitable treatment methods based on individual needs.
            </p>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mt-10">

            {approaches.map((item, index) => (

              <div
                key={index}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
              >

                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-48 sm:h-52 object-cover"
                />

                <div className="p-5 text-center">

                  <h3 className="font-bold text-lg text-gray-800">
                    {item.title}
                  </h3>

                  <p className="text-gray-500 text-sm mt-3 leading-6">
                    {item.description}
                  </p>

                </div>

              </div>

            ))}

          </div>
        </div>
      </section>

      {/* 5. MEET OUR EXPERTS */}
      <section className="bg-gray-50 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10">

        <div className="max-w-7xl mx-auto">

          <div className="text-center">

            <p className="text-violet-700 font-semibold text-sm sm:text-base">
              OUR TEAM
            </p>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mt-3">
              Meet Our Physiotherapists
            </h2>

            <p className="text-gray-600 mt-4 text-sm sm:text-base">
              Meet the professionals who support patients during their
              rehabilitation journey.
            </p>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-10 max-w-6xl mx-auto">

            {experts.map((expert, index) => (

              <div
                key={index}
                className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition duration-300"
              >

                <img
                  src={expert.image}
                  alt={expert.name}
                  loading="lazy"
                  className="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover mx-auto"
                />

                <h3 className="font-bold text-lg sm:text-xl mt-5 text-gray-800">
                  {expert.name}
                </h3>

                <p className="text-violet-700 mt-2 text-sm sm:text-base">
                  {expert.role}
                </p>

                <p className="text-gray-500 text-sm mt-3">
                  Physiotherapy Team
                </p>

              </div>

            ))}

          </div>
        </div>
      </section>

      {/* 6. WHAT OUR PATIENTS SAY */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10 bg-violet-50">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-10">

            <p className="text-violet-700 font-semibold text-sm sm:text-base">
              PATIENT EXPERIENCES
            </p>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mt-3">
              What Our Patients Say
            </h2>

            <p className="text-gray-600 mt-4 text-sm sm:text-base">
              Read about the experiences of our patients.
            </p>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">

            {testimonials.map((item, index) => (

              <div
                key={index}
                className="bg-white p-6 sm:p-7 rounded-2xl shadow-md hover:shadow-xl transition duration-300"
              >

                {/* STAR RATING */}
                <div className="flex items-center gap-1 mb-5">

                  {[1, 2, 3, 4, 5].map((rating) => (

                    <img
                      key={rating}
                      src={star}
                      alt=""
                      className="w-5 h-5 object-contain"
                    />

                  ))}

                </div>

                {/* REVIEW */}
                <p className="text-gray-600 leading-7 text-sm sm:text-base">
                  "{item.review}"
                </p>

                {/* PATIENT DETAILS */}
                <div className="border-t border-gray-100 mt-6 pt-5 flex items-center gap-3">

                  <div className="w-11 h-11 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center font-bold">
                    {item.name.charAt(0)}
                  </div>

                  <div>

                    <h3 className="font-bold text-gray-800">
                      {item.name}
                    </h3>

                    <p className="text-gray-500 text-xs sm:text-sm mt-1">
                      {item.treatment}
                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>
        </div>
      </section>

      {/* 7. OUR FACILITIES */}
      <section className="bg-violet-50 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10">

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">

          <div>

            <p className="text-violet-700 font-semibold text-sm sm:text-base">
              OUR FACILITIES
            </p>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mt-3 leading-tight">
              A Comfortable Space for Your Recovery
            </h2>

            <p className="text-gray-600 mt-5 leading-7 sm:leading-8 text-sm sm:text-base">
              We aim to provide a welcoming and comfortable environment
              for physiotherapy and rehabilitation sessions.
            </p>

            <ul className="mt-6 space-y-4 text-gray-700 text-sm sm:text-base">

              <li className="flex gap-3 items-start">
                <span className="text-violet-700 font-bold">✓</span>
                Dedicated treatment areas
              </li>

              <li className="flex gap-3 items-start">
                <span className="text-violet-700 font-bold">✓</span>
                Exercise and rehabilitation space
              </li>

              <li className="flex gap-3 items-start">
                <span className="text-violet-700 font-bold">✓</span>
                Patient-focused care environment
              </li>

              <li className="flex gap-3 items-start">
                <span className="text-violet-700 font-bold">✓</span>
                Individual treatment guidance
              </li>

            </ul>

          </div>

          <div className="bg-white rounded-2xl p-3 sm:p-4 shadow-lg">

            <img
              src={Aboutus1}
              alt="Physiotherapy clinic facilities"
              loading="lazy"
              className="w-full h-64 sm:h-80 md:h-[350px] object-cover rounded-xl"
            />

          </div>

        </div>
      </section>

      {/* 8. APPOINTMENT CTA */}
      <section className="bg-violet-800 text-white text-center px-5 sm:px-8 py-12 sm:py-16 md:py-20">

        <div className="max-w-3xl mx-auto">

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
            Ready to Take the First Step?
          </h2>

          <p className="mt-5 text-violet-100 leading-7 text-sm sm:text-base">
            Get in touch with our team to enquire about physiotherapy
            services and appointment availability.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mt-8">

            <Link
              to="/contact"
              className="bg-white text-violet-800 px-7 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
            >
              Book Appointment
            </Link>

            <Link
              to="/contact"
              className="border-2 border-white px-7 py-3 rounded-lg font-bold hover:bg-white hover:text-violet-800 transition"
            >
              Contact Us
            </Link>

          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <Footer />

    </div>
  );
};

export default Home;
