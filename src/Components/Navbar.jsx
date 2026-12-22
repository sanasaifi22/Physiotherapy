
import React, { useState } from "react";
// import profilephoto from "../assets/profilephoto.jpg";
import profilephoto from "../context/assets/profilephoto.jpg";
import dropdown_icon from "../context/assets/dropdown_icon.jpg";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [token, setToken] = useState(true);
  const [showMenu, setShowMenu] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const handleLogout = () => {
    setToken(false);
    setShowMenu(false);
    setMobileMenu(false);
    navigate("/login");
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "All Doctors", path: "/alldoctors" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="w-full bg-white shadow-md sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

        <div className="h-20 flex justify-between items-center">

          {/* Logo */}
          <Link
            to="/"
            className="text-blue-600 font-extrabold text-xl sm:text-2xl"
          >
            LOGOIPSIUM
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-5 lg:gap-8 text-sm lg:text-base font-medium text-gray-700">
            {navLinks.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`hover:text-blue-600 transition ${
                    isActive(item.path)
                      ? "text-blue-600 font-semibold"
                      : ""
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Profile Dropdown */}
          <div className="relative">

            {token ? (
              <>
                <button
                  onClick={() => setShowMenu(!showMenu)}
                  className="flex items-center gap-2 focus:outline-none"
                  aria-label="Profile menu"
                  aria-expanded={showMenu}
                >
                  <img
                    src={profilephoto}
                    alt="Profile"
                    className="h-10 w-10 rounded-full object-cover border"
                  />

                  <img
                    src={dropdown_icon}
                    alt=""
                    className="w-3"
                  />
                </button>

                {showMenu && (
                  <div className="absolute right-0 top-14 w-48 bg-white shadow-xl border rounded-lg overflow-hidden">

                    <button
                      onClick={() => {
                        navigate("/myprofile");
                        setShowMenu(false);
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-gray-100"
                    >
                      My Profile
                    </button>

                    <button
                      onClick={() => {
                        navigate("/myappointments");
                        setShowMenu(false);
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-gray-100"
                    >
                      My Appointments
                    </button>

                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-3 hover:bg-gray-100 text-red-500"
                    >
                      Logout
                    </button>

                  </div>
                )}
              </>
            ) : (
              <button
                onClick={() => navigate("/signup")}
                className="hidden sm:block px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition"
              >
                Create Account
              </button>
            )}

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="md:hidden text-2xl text-blue-600 p-2"
            aria-label="Toggle navigation"
            aria-expanded={mobileMenu}
          >
            {mobileMenu ? <FaTimes /> : <FaBars />}
          </button>

        </div>

        {/* Mobile Navigation */}
        {mobileMenu && (
          <div className="md:hidden border-t border-gray-100 py-4">

            <ul className="flex flex-col gap-2 text-gray-700 font-medium">

              {navLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={() => setMobileMenu(false)}
                    className={`block px-4 py-3 rounded-lg ${
                      isActive(item.path)
                        ? "bg-blue-50 text-blue-600"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}

              {!token && (
                <li>
                  <button
                    onClick={() => {
                      navigate("/signup");
                      setMobileMenu(false);
                    }}
                    className="w-full text-left px-4 py-3 text-blue-600"
                  >
                    Create Account
                  </button>
                </li>
              )}

            </ul>
          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
