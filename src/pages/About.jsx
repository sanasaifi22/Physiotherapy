
// import React from "react";
// import { Link } from "react-router-dom";


// import aboutus from "../context/assets/aboutus.jpg";

// import physiotherapist1 from "../context/assets/physsiotheraist.jpg";
// import physiotherapist2 from "../context/assets/physiotherapist2.jpg";
// import physiotherapist3 from "../context/assets/physiotherapist3.jpg";

// import ManualTherapy from "../context/assets/ManualTherapy.jpg";
// import ExerciseTherapy from "../context/assets/ExerciseTherapy.jpg";
// import ElectroThearpy from "../context/assets/ElectroThearpy.jpg";
// import PostureCorrection from "../context/assets/PostureCorrection.jpg";

// import Footer from "../Components/Footer";

// const About = () => {
//   // Treatment Approaches
//   const approaches = [
//     {
//       id: 1,
//       title: "Manual Therapy",
//       image: ManualTherapy,
//       description:
//         "Hands-on techniques to improve movement and reduce discomfort.",
//     },
//     {
//       id: 2,
//       title: "Exercise Therapy",
//       image: ExerciseTherapy,
//       description:
//         "Guided exercises to improve strength, flexibility and mobility.",
//     },
//     {
//       id: 3,
//       title: "Electrotherapy",
//       image: ElectroThearpy,
//       description:
//         "Therapeutic techniques used as part of a suitable treatment plan.",
//     },
//     {
//       id: 4,
//       title: "Posture Correction",
//       image: PostureCorrection,
//       description:
//         "Exercises and guidance to help improve body posture.",
//     },
//   ];

//   // Why Choose Us
//   const benefits = [
//     "Personalized Care",
//     "Patient-Focused Approach",
//     "Comfortable Environment",
//     "Individual Treatment Plans",
//     "Recovery Guidance",
//     "Focus on Mobility and Wellness",
//   ];

//   // Physiotherapist Team
//   const team = [
//     {
//       id: 1,
//       name: "Physiotherapist 1",
//       role: "Musculoskeletal Care",
//       image: physiotherapist1,
//     },
//     {
//       id: 2,
//       name: "Physiotherapist 2",
//       role: "Sports Rehabilitation",
//       image: physiotherapist2,
//     },
//     {
//       id: 3,
//       name: "Physiotherapist 3",
//       role: "Physical Rehabilitation",
//       image: physiotherapist3,
//     },
//   ];

//   return (
//     <div className="w-full overflow-hidden bg-white">

//       {/* PAGE HEADING */}
//       <section className="bg-violet-50 px-4 sm:px-6 py-14 sm:py-16 md:py-20 text-center">
//         <div className="max-w-4xl mx-auto">
//           <p className="text-violet-700 font-semibold text-sm sm:text-base">
//             GET TO KNOW US
//           </p>

//           <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-violet-800 mt-3 leading-tight">
//             About Our Physiotherapy Center
//           </h1>

//           <p className="text-gray-600 mt-5 leading-7 text-sm sm:text-base max-w-3xl mx-auto">
//             We are dedicated to helping people improve their mobility,
//             reduce pain and live healthier lives through personalized
//             physiotherapy and rehabilitation care.
//           </p>
//         </div>
//       </section>

//       {/* WHO WE ARE */}
//       <section className="px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20">
//         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">

//           <div>
//             <p className="text-violet-700 font-semibold text-sm sm:text-base">
//               WHO WE ARE
//             </p>

//             <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mt-3 leading-tight">
//               Helping You Move Better and Live Healthier
//             </h2>

//             <p className="text-gray-600 mt-5 leading-7 sm:leading-8 text-sm sm:text-base">
//               Our physiotherapy center focuses on providing patient-centered
//               care and rehabilitation support. We aim to help individuals
//               recover movement, improve strength and manage physical
//               discomfort through suitable treatment plans.
//             </p>

//             <p className="text-gray-600 mt-4 leading-7 sm:leading-8 text-sm sm:text-base">
//               We believe every patient deserves attention, guidance
//               and a treatment approach based on their individual needs.
//             </p>

//             <Link
//               to="/contact"
//               className="inline-block mt-7 bg-violet-700 text-white px-7 py-3 rounded-lg font-semibold hover:bg-violet-800 transition"
//             >
//               Contact Us
//             </Link>
//           </div>

//           <div>
//             <img
//               src={Aboutus1}
//               alt="Physiotherapy treatment center"
//               loading="lazy"
//               className="w-full h-64 sm:h-80 md:h-[400px] object-cover rounded-2xl shadow-lg"
//             />
//           </div>
//         </div>
//       </section>

//       {/* MISSION AND VISION */}
//       <section className="px-4 sm:px-6 lg:px-10 py-12 sm:py-16 bg-gray-50">
//         <div className="max-w-7xl mx-auto">

//           <div className="text-center mb-10">
//             <p className="text-violet-700 font-semibold">
//               OUR PURPOSE
//             </p>

//             <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mt-3">
//               Our Mission and Vision
//             </h2>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">

//             <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md border-t-4 border-violet-600">
//               <h2 className="text-xl sm:text-2xl font-bold text-violet-700">
//                 Our Mission
//               </h2>

//               <p className="text-gray-600 mt-4 leading-7 text-sm sm:text-base">
//                 Our mission is to support patients in improving their
//                 physical health, mobility and quality of life through
//                 personalized physiotherapy and rehabilitation care.
//               </p>
//             </div>

//             <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md border-t-4 border-violet-600">
//               <h2 className="text-xl sm:text-2xl font-bold text-violet-700">
//                 Our Vision
//               </h2>

//               <p className="text-gray-600 mt-4 leading-7 text-sm sm:text-base">
//                 Our vision is to create a welcoming healthcare environment
//                 where every individual feels supported throughout their
//                 recovery journey.
//               </p>
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* TREATMENT APPROACHES */}
//       <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10 bg-white">
//         <div className="max-w-7xl mx-auto">

//           <div className="text-center">
//             <p className="text-violet-700 font-semibold text-sm sm:text-base">
//               OUR APPROACH
//             </p>

//             <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mt-3">
//               Treatment Approaches
//             </h2>

//             <p className="text-gray-600 mt-4 text-sm sm:text-base">
//               We focus on suitable treatment methods based on individual needs.
//             </p>
//           </div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mt-10">

//             {approaches.map((item) => (
//               <div
//                 key={item.id}
//                 className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
//               >
//                 <img
//                   src={item.image}
//                   alt={item.title}
//                   loading="lazy"
//                   className="w-full h-48 sm:h-52 object-cover"
//                 />

//                 <div className="p-5 text-center">
//                   <h3 className="font-bold text-lg text-gray-800">
//                     {item.title}
//                   </h3>

//                   <p className="text-gray-500 text-sm mt-3 leading-6">
//                     {item.description}
//                   </p>
//                 </div>
//               </div>
//             ))}

//           </div>
//         </div>
//       </section>

//       {/* WHY CHOOSE US */}
//       <section className="px-4 sm:px-6 lg:px-10 py-12 sm:py-16 bg-gray-50">
//         <div className="max-w-7xl mx-auto">

//           <div className="text-center mb-10">
//             <p className="text-violet-700 font-semibold">
//               OUR COMMITMENT
//             </p>

//             <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mt-3">
//               Why Choose Us?
//             </h2>
//           </div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">

//             {benefits.map((item, index) => (
//               <div
//                 key={index}
//                 className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition flex items-center gap-4"
//               >
//                 <span className="w-10 h-10 shrink-0 rounded-full bg-violet-100 flex items-center justify-center text-violet-700 font-bold">
//                   ✓
//                 </span>

//                 <h3 className="font-semibold text-base sm:text-lg text-gray-800">
//                   {item}
//                 </h3>
//               </div>
//             ))}

//           </div>
//         </div>
//       </section>

//       {/* MEET OUR PHYSIOTHERAPISTS */}
//       <section className="px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20">
//         <div className="max-w-7xl mx-auto">

//           <div className="text-center mb-10">
//             <p className="text-violet-700 font-semibold">
//               OUR TEAM
//             </p>

//             <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mt-3">
//               Meet Our Physiotherapists
//             </h2>

//             <p className="text-gray-600 mt-4 text-sm sm:text-base max-w-2xl mx-auto">
//               Meet the professionals who support patients during their
//               rehabilitation journey.
//             </p>
//           </div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">

//             {team.map((person) => (
//               <div
//                 key={person.id}
//                 className="bg-white shadow-md hover:shadow-xl rounded-2xl overflow-hidden text-center transition duration-300"
//               >
//                 <div className="bg-violet-50 p-6">
//                   <img
//                     src={person.image}
//                     alt={person.name}
//                     loading="lazy"
//                     className="w-32 h-32 sm:w-36 sm:h-36 rounded-full object-cover mx-auto border-4 border-white shadow-md"
//                   />
//                 </div>

//                 <div className="p-5">
//                   <h3 className="font-bold text-lg sm:text-xl text-gray-800">
//                     {person.name}
//                   </h3>

//                   <p className="text-violet-700 text-sm sm:text-base mt-2">
//                     {person.role}
//                   </p>

//                   <p className="text-gray-500 text-sm mt-3">
//                     Physiotherapy Team
//                   </p>
//                 </div>
//               </div>
//             ))}

//           </div>
//         </div>
//       </section>

//       {/* CALL TO ACTION */}
//       <section className="bg-violet-800 text-white text-center px-5 sm:px-8 py-12 sm:py-16 lg:py-20">
//         <div className="max-w-3xl mx-auto">

//           <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
//             Start Your Recovery Journey
//           </h2>

//           <p className="mt-4 text-violet-100 text-sm sm:text-base leading-7">
//             Contact us to learn more about our physiotherapy services
//             and appointment enquiries.
//           </p>

//           <Link
//             to="/contact"
//             className="inline-block mt-7 bg-white text-violet-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
//           >
//             Contact Us
//           </Link>

//         </div>
//       </section>

//       {/* FOOTER */}
//       <Footer />

//     </div>
//   );
// };

// export default About;




import React from "react";
import { Link } from "react-router-dom";

import aboutus from "../context/assets/aboutus.jpg";

import physiotherapist1 from "../context/assets/physsiotheraist.jpg";
import physiotherapist2 from "../context/assets/physiotherapist2.jpg";
import physiotherapist3 from "../context/assets/physiotherapist3.jpg";

import ManualTherapy from "../context/assets/ManualTherapy.jpg";
import ExerciseTherapy from "../context/assets/ExerciseTherapy.jpg";
import ElectroThearpy from "../context/assets/ElectroThearpy.jpg";
import PostureCorrection from "../context/assets/PostureCorrection.jpg";

import Footer from "../Components/Footer";

const About = () => {
  const approaches = [
    {
      id: 1,
      title: "Manual Therapy",
      image: ManualTherapy,
      description:
        "Hands-on techniques to improve movement and reduce discomfort.",
    },
    {
      id: 2,
      title: "Exercise Therapy",
      image: ExerciseTherapy,
      description:
        "Guided exercises to improve strength, flexibility and mobility.",
    },
    {
      id: 3,
      title: "Electrotherapy",
      image: ElectroThearpy,
      description:
        "Therapeutic techniques used as part of a suitable treatment plan.",
    },
    {
      id: 4,
      title: "Posture Correction",
      image: PostureCorrection,
      description:
        "Exercises and guidance to help improve body posture.",
    },
  ];

  const benefits = [
    "Personalized Care",
    "Patient-Focused Approach",
    "Comfortable Environment",
    "Individual Treatment Plans",
    "Recovery Guidance",
    "Focus on Mobility and Wellness",
  ];

  const team = [
    {
      id: 1,
      name: "Physiotherapist 1",
      role: "Musculoskeletal Care",
      image: physiotherapist1,
    },
    {
      id: 2,
      name: "Physiotherapist 2",
      role: "Sports Rehabilitation",
      image: physiotherapist2,
    },
    {
      id: 3,
      name: "Physiotherapist 3",
      role: "Physical Rehabilitation",
      image: physiotherapist3,
    },
  ];

  return (
    <div className="w-full overflow-hidden bg-white">

      {/* PAGE HEADING */}
      <section className="bg-violet-50 px-4 sm:px-6 py-14 sm:py-16 md:py-20 text-center">
        <div className="max-w-4xl mx-auto">

          <p className="text-violet-700 font-semibold text-sm sm:text-base">
            GET TO KNOW US
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-violet-800 mt-3 leading-tight">
            About Our Physiotherapy Center
          </h1>

          <p className="text-gray-600 mt-5 leading-7 text-sm sm:text-base max-w-3xl mx-auto">
            We are dedicated to helping people improve their mobility,
            reduce pain and live healthier lives through personalized
            physiotherapy and rehabilitation care.
          </p>

        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">

          <div>

            <p className="text-violet-700 font-semibold text-sm sm:text-base">
              WHO WE ARE
            </p>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mt-3 leading-tight">
              Helping You Move Better and Live Healthier
            </h2>

            <p className="text-gray-600 mt-5 leading-7 sm:leading-8 text-sm sm:text-base">
              Our physiotherapy center focuses on providing patient-centered
              care and rehabilitation support. We aim to help individuals
              recover movement, improve strength and manage physical
              discomfort through suitable treatment plans.
            </p>

            <p className="text-gray-600 mt-4 leading-7 sm:leading-8 text-sm sm:text-base">
              We believe every patient deserves attention, guidance
              and a treatment approach based on their individual needs.
            </p>

            <Link
              to="/contact"
              className="inline-block mt-7 bg-violet-700 text-white px-7 py-3 rounded-lg font-semibold hover:bg-violet-800 transition"
            >
              Contact Us
            </Link>

          </div>

          <div>
            <img
              src={aboutus}
              alt="Physiotherapy treatment center"
              loading="lazy"
              className="w-full h-64 sm:h-80 md:h-[400px] object-cover rounded-2xl shadow-lg"
            />
          </div>

        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="px-4 sm:px-6 lg:px-10 py-12 sm:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-10">

            <p className="text-violet-700 font-semibold">
              OUR PURPOSE
            </p>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mt-3">
              Our Mission and Vision
            </h2>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">

            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md border-t-4 border-violet-600">

              <h2 className="text-xl sm:text-2xl font-bold text-violet-700">
                Our Mission
              </h2>

              <p className="text-gray-600 mt-4 leading-7 text-sm sm:text-base">
                Our mission is to support patients in improving their
                physical health, mobility and quality of life through
                personalized physiotherapy and rehabilitation care.
              </p>

            </div>

            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md border-t-4 border-violet-600">

              <h2 className="text-xl sm:text-2xl font-bold text-violet-700">
                Our Vision
              </h2>

              <p className="text-gray-600 mt-4 leading-7 text-sm sm:text-base">
                Our vision is to create a welcoming healthcare environment
                where every individual feels supported throughout their
                recovery journey.
              </p>

            </div>

          </div>
        </div>
      </section>

      {/* TREATMENT APPROACHES */}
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

            {approaches.map((item) => (
              <div
                key={item.id}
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

      {/* WHY CHOOSE US */}
      <section className="px-4 sm:px-6 lg:px-10 py-12 sm:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-10">

            <p className="text-violet-700 font-semibold">
              OUR COMMITMENT
            </p>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mt-3">
              Why Choose Us?
            </h2>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">

            {benefits.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition flex items-center gap-4"
              >

                <span className="w-10 h-10 shrink-0 rounded-full bg-violet-100 flex items-center justify-center text-violet-700 font-bold">
                  ✓
                </span>

                <h3 className="font-semibold text-base sm:text-lg text-gray-800">
                  {item}
                </h3>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* MEET OUR PHYSIOTHERAPISTS */}
      <section className="px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-10">

            <p className="text-violet-700 font-semibold">
              OUR TEAM
            </p>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mt-3">
              Meet Our Physiotherapists
            </h2>

            <p className="text-gray-600 mt-4 text-sm sm:text-base max-w-2xl mx-auto">
              Meet the professionals who support patients during their
              rehabilitation journey.
            </p>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">

            {team.map((person) => (
              <div
                key={person.id}
                className="bg-white shadow-md hover:shadow-xl rounded-2xl overflow-hidden text-center transition duration-300"
              >

                <div className="bg-violet-50 p-6">

                  <img
                    src={person.image}
                    alt={person.name}
                    loading="lazy"
                    className="w-32 h-32 sm:w-36 sm:h-36 rounded-full object-cover mx-auto border-4 border-white shadow-md"
                  />

                </div>

                <div className="p-5">

                  <h3 className="font-bold text-lg sm:text-xl text-gray-800">
                    {person.name}
                  </h3>

                  <p className="text-violet-700 text-sm sm:text-base mt-2">
                    {person.role}
                  </p>

                  <p className="text-gray-500 text-sm mt-3">
                    Physiotherapy Team
                  </p>

                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-violet-800 text-white text-center px-5 sm:px-8 py-12 sm:py-16 lg:py-20">

        <div className="max-w-3xl mx-auto">

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
            Start Your Recovery Journey
          </h2>

          <p className="mt-4 text-violet-100 text-sm sm:text-base leading-7">
            Contact us to learn more about our physiotherapy services
            and appointment enquiries.
          </p>

          <Link
            to="/contact"
            className="inline-block mt-7 bg-white text-violet-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Contact Us
          </Link>

        </div>
      </section>

      {/* FOOTER */}
      <Footer />

    </div>
  );
};

export default About;
