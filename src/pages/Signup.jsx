import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Signup = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.password) {
      setError("All Fields Are Required");
      return;
    }

    // password validation
    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    // ⭐ signup data save in localStorage
    localStorage.setItem("user", JSON.stringify(formData));

    setError("");
    alert("Signup Successfully");

    navigate("/login");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className='h-auto w-96 rounded-2xl shadow-md px-7 py-10 mx-auto mt-10 border border-gray-200'
    >

      <h1 className='font-bold text-3xl text-center mb-2'>Signup</h1>

      {error && <p className='text-red-500 text-sm mb-3'>{error}</p>}

      {/* Username */}
      <div className='mb-4'>
        <label className='block mb-1 text-sm font-medium'>Username</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder='Enter username'
          className='w-full h-10 px-3 border border-gray-400 rounded-xl focus:outline-none focus:border-blue-600'
        />
      </div>

      {/* Email */}
      <div className='mb-4'>
        <label className='block mb-1 text-sm font-medium'>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder='Enter email'
          className='w-full h-10 px-3 border border-gray-400 rounded-xl focus:outline-none focus:border-blue-600'
        />
      </div>

      {/* Password */}
      <div className='mb-4'>
        <label className='block mb-1 text-sm font-medium'>Password</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder='Enter password'
          className='w-full h-10 px-3 border border-gray-400 rounded-xl focus:outline-none focus:border-blue-600'
        />
      </div>

      <button
        type="submit"
        className='bg-blue-700 text-white h-10 w-full rounded-xl mt-3 hover:bg-blue-800'
      >
        Create Account
      </button>

      <p className='text-sm text-center mt-4'>
        Already have an account?
        <span
          onClick={() => navigate("/login")}
          className='text-blue-600 cursor-pointer ml-1'
        >
          Login
        </span>
      </p>

    </form>
  )
}

export default Signup