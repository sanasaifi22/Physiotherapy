import React, { useState } from "react";
import profilephoto from "../assets/profilephoto.jpg";

const MyProfile = () => {

  const [userData, setUserData] = useState({
    name: "Sana Saifi",
    email: "sanasaifi14@gmail.com",
    phone: "+91 8800364561",
    address: {
      line1: "57th Cross, Richward",
      line2: "Dundahera Ghaziabad"
    },
    gender: "Female",
    dob: "2005-09-20"
  });

  const [isEdit, setEdit] = useState(false);

  return (
    <div className="max-w-md mx-auto p-6">

      {/* Profile Image */}
      <img
        src={profilephoto}
        alt="profile"
        className="rounded-2xl w-36 mx-auto mb-6"
      />

      {/* Name */}
      {isEdit ? (
        <input
          type="text"
          value={userData.name}
          onChange={(e) =>
            setUserData((prev) => ({
              ...prev,
              name: e.target.value
            }))
          }
          className="text-2xl border p-2 w-full mb-4"
        />
      ) : (
        <p className="text-2xl font-semibold text-center mb-4">
          {userData.name}
        </p>
      )}

      {/* Contact Information */}
      <div className="mb-6">

        <p className="font-semibold mb-2">Contact Information</p>

        {/* Email */}
        <p>Email:</p>

        {isEdit ? (
          <input
            type="email"
            value={userData.email}
            onChange={(e) =>
              setUserData((prev) => ({
                ...prev,
                email: e.target.value
              }))
            }
            className="border p-2 w-full mb-2"
          />
        ) : (
          <p className="mb-2">{userData.email}</p>
        )}

        {/* Phone */}
        <p>Phone:</p>

        {isEdit ? (
          <input
            type="text"
            value={userData.phone}
            onChange={(e) =>
              setUserData((prev) => ({
                ...prev,
                phone: e.target.value
              }))
            }
            className="border p-2 w-full mb-2"
          />
        ) : (
          <p className="mb-2">{userData.phone}</p>
        )}

        {/* Address */}
        <p>Address:</p>

        {isEdit ? (
          <div>
            <input
              type="text"
              value={userData.address.line1}
              onChange={(e) =>
                setUserData((prev) => ({
                  ...prev,
                  address: {
                    ...prev.address,
                    line1: e.target.value
                  }
                }))
              }
              className="border p-2 w-full mb-2"
            />

            <input
              type="text"
              value={userData.address.line2}
              onChange={(e) =>
                setUserData((prev) => ({
                  ...prev,
                  address: {
                    ...prev.address,
                    line2: e.target.value
                  }
                }))
              }
              className="border p-2 w-full"
            />
          </div>
        ) : (
          <p>
            {userData.address.line1} <br />
            {userData.address.line2}
          </p>
        )}

      </div>

      {/* Basic Information */}
      <div className="mb-6">

        <p className="font-semibold mb-2">Basic Information</p>

        {/* Gender */}
        <p>Gender:</p>

        {isEdit ? (
          <select
            value={userData.gender}
            onChange={(e) =>
              setUserData((prev) => ({
                ...prev,
                gender: e.target.value
              }))
            }
            className="border p-2 w-full mb-2"
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        ) : (
          <p className="mb-2">{userData.gender}</p>
        )}

        {/* DOB */}
        <p>Birthday:</p>

        {isEdit ? (
          <input
            type="date"
            value={userData.dob}
            onChange={(e) =>
              setUserData((prev) => ({
                ...prev,
                dob: e.target.value
              }))
            }
            className="border p-2 w-full"
          />
        ) : (
          <p>{userData.dob}</p>
        )}

      </div>

      {/* Buttons */}
      <div className="text-center">

        {isEdit ? (
          <button
            onClick={() => setEdit(false)}
            className="bg-green-500 text-white px-6 py-2 rounded"
          >
            Save Information
          </button>
        ) : (
          <button
            onClick={() => setEdit(true)}
            className="bg-blue-500 text-white px-6 py-2 rounded"
          >
            Edit
          </button>
        )}

      </div>

    </div>
  );
};

export default MyProfile;




