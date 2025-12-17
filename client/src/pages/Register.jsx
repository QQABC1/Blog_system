import React from 'react'
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // 修正导入
import axios from 'axios'

const Register = () => {
  const [inputs, setInputs] = useState({
    username: "",
    email: "",
    password: "",
  })
  const [err, setError] = useState(null);
  const navigate = useNavigate()

  const handleChange = e => {
    setInputs(prev => ({...prev, [e.target.name]: e.target.value}))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post("http://localhost:8800/api/auth/register", inputs)
      navigate("/login")
    } catch (err) {
      // 修改错误处理逻辑
      setError(err.response?.data?.error || 'Registration failed');
    }
  }

  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-gray-100 px-4'>
      <div className='w-full max-w-md bg-white rounded-lg shadow-md p-8'>
        <h1 className='text-3xl font-bold text-center text-gray-800 mb-6'>Register</h1>
        <form className='space-y-6'>
          <div>
            <input 
              type="text" 
              placeholder="username"
              name="username"
              onChange={handleChange} 
              className='w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors'
            />
          </div>
          <div>
            <input
              type="email"
              placeholder="email"
              name="email"
              onChange={handleChange} 
              className='w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors'
            />
          </div>
          <div>
            <input
              type="password"
              placeholder="password"
              name="password"
              onChange={handleChange} 
              className='w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors'
            />
          </div>
          <button 
            className='w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-md transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
            onClick={handleSubmit}
          >
            Register
          </button>
          {err && <p className='font-medium text-red-500 text-center'>{err}</p>}
          <div className="mt-2">
            <Link
              to="/login"
              className="text-blue-600 hover:text-blue-800 hover:underline transition-colors duration-300 text-center font-bold"
            >
              Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Register;