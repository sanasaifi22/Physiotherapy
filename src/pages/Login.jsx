
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })

  const [error, setError] = useState("")

  // input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // form submit
  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.email || !formData.password) {
      setError("All fields are required")
      return
    }

    // signup data localStorage se lo
    const storedUser = JSON.parse(localStorage.getItem("user"))

    if (!storedUser) {
      setError("Please signup first")
      return
    }

    // email password match check
    if (
      formData.email === storedUser.email &&
      formData.password === storedUser.password
    ) {
      setError("")
      alert("Login Successful")

      navigate("/dashboard")
    } else {
      setError("Invalid email or password")
    }
  }

  return (
    <div className='h-auto w-96 border border-gray-300 px-10 py-8 rounded-3xl mt-14 mx-auto shadow-md'>

      <h1 className='font-bold text-3xl text-center mb-6'>Login</h1>

      <form onSubmit={handleSubmit}>

        {/* Email */}
        <div className='mb-4'>
          <label className='block mb-1 text-sm font-medium'>
            Mobile Number / Email Id
          </label>

          <input
            type="text"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder='Enter Mobile Number / Email'
            className='h-10 w-full px-3 border border-gray-400 rounded-xl focus:outline-none focus:border-blue-600'
          />
        </div>

        {/* Password */}
        <div className='mb-4'>
          <label className='block mb-1 text-sm font-medium'>
            Password
          </label>

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder='Enter Password'
            className='h-10 w-full px-3 border border-gray-400 rounded-xl focus:outline-none focus:border-blue-600'
          />
        </div>

        {error && (
          <p className='text-red-500 text-sm mb-2'>
            {error}
          </p>
        )}

        <button
          type="submit"
          className='w-full h-10 bg-blue-600 text-white rounded-xl mt-3 hover:bg-blue-700'
        >
          Login
        </button>

      </form>

    </div>
  )
}

export default Login