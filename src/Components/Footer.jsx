
import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTwitter
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-blue-700 text-white pt-12 pb-6 mt-16">

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 px-6 md:px-12">

        {/* About */}
        <div>
          <h2 className="text-2xl font-bold mb-5">
            LOGOIPSIUM
          </h2>

          <p className="text-blue-100 leading-7 max-w-sm">
            We provide quality healthcare services with
            experienced doctors and modern facilities.
            Your health and well-being are our priority.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-bold mb-5">
            Quick Links
          </h2>

          <ul className="space-y-3 text-blue-100">

            <li>
              <Link to="/" className="hover:text-white hover:underline">
                Home
              </Link>
            </li>

            <li>
              <Link to="/about" className="hover:text-white hover:underline">
                About Us
              </Link>
            </li>

            <li>
              <Link to="/alldoctors" className="hover:text-white hover:underline">
                All Doctors
              </Link>
            </li>

            <li>
              <Link to="/myappointments" className="hover:text-white hover:underline">
                My Appointments
              </Link>
            </li>

            <li>
              <Link to="/contact" className="hover:text-white hover:underline">
                Contact
              </Link>
            </li>

          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <h2 className="text-xl font-bold mb-5">
            Contact Us
          </h2>

          <div className="space-y-3 text-blue-100">
            <p>Address: 123 Health Street, Noida, UP</p>
            <p>Phone: +91 9876543210</p>
            <p>Email: hello@example.com</p>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-5 mt-6 text-2xl">

            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer"
              aria-label="Facebook" className="hover:text-blue-300 transition">
              <FaFacebook />
            </a>

            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer"
              aria-label="Instagram" className="hover:text-pink-300 transition">
              <FaInstagram />
            </a>

            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"
              aria-label="LinkedIn" className="hover:text-sky-300 transition">
              <FaLinkedin />
            </a>

            <a href="https://www.twitter.com/" target="_blank" rel="noreferrer"
              aria-label="Twitter" className="hover:text-sky-300 transition">
              <FaTwitter />
            </a>

          </div>
        </div>

      </div>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="border-t border-blue-400 mt-10 pt-6 text-center text-blue-100 text-sm">
          © {new Date().getFullYear()} Sana Clinic. All rights reserved.
        </div>
      </div>

    </footer>
  );
}

export default Footer;
