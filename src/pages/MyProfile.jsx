

import React, { useContext, useEffect, useState } from "react";
// import profilephoto from "../assets/profilephoto.jpg";
import profilephoto from "../context/assets/profilephoto.jpg";
import { AppContext } from "../context/AppContext";

const defaultUserData = {
  name: "",
  email: "",
  phone: "",
  address: {
    line1: "",
    line2: "",
  },
  gender: "Other",
  dob: "",
};

const MyProfile = () => {
  const { userData: contextUserData, setUserData: updateContextUser } =
    useContext(AppContext);

  const [userData, setUserData] = useState(defaultUserData);
  const [isEdit, setEdit] = useState(false);

  // Load saved profile data
  useEffect(() => {
    const savedData = localStorage.getItem("userData");

    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);

        const updatedData = {
          ...defaultUserData,
          ...parsedData,
          address: {
            ...defaultUserData.address,
            ...parsedData.address,
          },
        };

        setUserData(updatedData);
        updateContextUser(updatedData);
      } catch (error) {
        console.error("Error loading profile:", error);
        setUserData(contextUserData || defaultUserData);
      }
    } else if (contextUserData) {
      setUserData(contextUserData);
    }
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "line1" || name === "line2") {
      setUserData((prev) => ({
        ...prev,
        address: {
          ...prev.address,
          [name]: value,
        },
      }));
    } else {
      setUserData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  // Save profile
  const handleSave = (e) => {
    e.preventDefault();

    updateContextUser(userData);
    localStorage.setItem("userData", JSON.stringify(userData));

    setEdit(false);
    alert("Profile updated successfully!");
  };

  // Cancel editing
  const handleCancel = () => {
    const savedData = localStorage.getItem("userData");

    if (savedData) {
      try {
        setUserData(JSON.parse(savedData));
      } catch {
        setUserData(contextUserData || defaultUserData);
      }
    } else {
      setUserData(contextUserData || defaultUserData);
    }

    setEdit(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-md p-5 sm:p-8">

        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
            My Profile
          </h1>

          <p className="text-gray-500 mt-2 text-sm">
            Manage your personal information
          </p>
        </div>

        {/* Profile Image */}
        <div className="flex flex-col items-center mb-8">
          <img
            src={profilephoto}
            alt="Profile"
            className="w-32 h-32 sm:w-36 sm:h-36 rounded-full object-cover border-4 border-violet-100 shadow-sm"
          />

          <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mt-4">
            {userData.name || "Your Name"}
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            Patient Profile
          </p>
        </div>

        <form onSubmit={handleSave}>

          {/* Personal Information */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 border-b pb-3 mb-5">
              Personal Information
            </h3>

            {/* Full Name */}
            <div className="mb-5">
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Full Name
              </label>

              {isEdit ? (
                <input
                  type="text"
                  name="name"
                  value={userData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-100"
                />
              ) : (
                <p className="text-gray-800">
                  {userData.name || "Not provided"}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="mb-5">
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Email Address
              </label>

              {isEdit ? (
                <input
                  type="email"
                  name="email"
                  value={userData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-100"
                />
              ) : (
                <p className="text-gray-800">
                  {userData.email || "Not provided"}
                </p>
              )}
            </div>

            {/* Phone */}
            <div className="mb-5">
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Phone Number
              </label>

              {isEdit ? (
                <input
                  type="tel"
                  name="phone"
                  value={userData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-100"
                />
              ) : (
                <p className="text-gray-800">
                  {userData.phone || "Not provided"}
                </p>
              )}
            </div>
          </div>

          {/* Address Information */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 border-b pb-3 mb-5">
              Address Information
            </h3>

            {/* Address Line 1 */}
            <div className="mb-5">
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Address Line 1
              </label>

              {isEdit ? (
                <input
                  type="text"
                  name="line1"
                  value={userData.address?.line1 || ""}
                  onChange={handleChange}
                  placeholder="Enter address line 1"
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-violet-600"
                />
              ) : (
                <p className="text-gray-800">
                  {userData.address?.line1 || "Not provided"}
                </p>
              )}
            </div>

            {/* Address Line 2 */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Address Line 2
              </label>

              {isEdit ? (
                <input
                  type="text"
                  name="line2"
                  value={userData.address?.line2 || ""}
                  onChange={handleChange}
                  placeholder="Enter address line 2"
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-violet-600"
                />
              ) : (
                <p className="text-gray-800">
                  {userData.address?.line2 || "Not provided"}
                </p>
              )}
            </div>
          </div>

          {/* Basic Information */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 border-b pb-3 mb-5">
              Basic Information
            </h3>

            {/* Gender */}
            <div className="mb-5">
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Gender
              </label>

              {isEdit ? (
                <select
                  name="gender"
                  value={userData.gender}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-violet-600"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              ) : (
                <p className="text-gray-800">
                  {userData.gender || "Not provided"}
                </p>
              )}
            </div>

            {/* Date of Birth */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Date of Birth
              </label>

              {isEdit ? (
                <input
                  type="date"
                  name="dob"
                  value={userData.dob}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-violet-600"
                />
              ) : (
                <p className="text-gray-800">
                  {userData.dob || "Not provided"}
                </p>
              )}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-5 border-t">
            {isEdit ? (
              <>
                <button
                  type="submit"
                  className="bg-violet-700 hover:bg-violet-800 text-white px-8 py-3 rounded-full font-medium transition"
                >
                  Save Information
                </button>

                <button
                  type="button"
                  onClick={handleCancel}
                  className="border border-gray-300 hover:bg-gray-100 text-gray-700 px-8 py-3 rounded-full font-medium transition"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setEdit(true)}
                className="bg-violet-700 hover:bg-violet-800 text-white px-8 py-3 rounded-full font-medium transition"
              >
                Edit Profile
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default MyProfile;

