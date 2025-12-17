import React, { useState } from 'react'
import { use } from 'react';
import { Link } from 'react-router';
import { useNavigate } from 'react-router';
import axios from 'axios';
import { useContext } from 'react';
import { AuthContext } from '../context/authContext.jsx';

const Login = () => {
  const [inputs, setInputs] = useState({
      username: "",
      password: "",
    })
    const [err, setError] = useState(null);
    const navigate = useNavigate()
    const {login} = useContext(AuthContext)

    const handleChange = e => {
      setInputs(prev => ({...prev, [e.target.name]: e.target.value}))
    }

    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
      
        await login(inputs);
        navigate("/");
      } catch (err) {
        console.error("登录错误:", err); // 打印完整错误对象
        console.error("错误响应:", err.response); // 打印响应数据
        setError(err.response?.data?.error || 'Login failed');
      }
};

  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-gray-100 px-4'>
      <div className='w-full max-w-md bg-white rounded-lg shadow-md p-8'>
        <h1 className='text-3xl font-bold text-center text-gray-800 mb-6'>Login</h1>
        <form className='space-y-6'>
          <div>
            <input 
              type="text" 
              placeholder="username"
              name = "username"
              onChange ={handleChange}
              className='w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors'
            />
          </div>
          <div>
            <input 
              type="password" 
              placeholder="password"
              name = "password"
              onChange ={handleChange} 
              className='w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors'
            />
          </div>
          <button 
            onClick={handleSubmit}
            className='w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-md transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
          >
            Login
          </button>
          {err && <p className='font-medium text-red-500 text-center' >{err}</p>}
          <span>Don't have an account?</span>
            <div className="mt-2">
                <Link
                    to="/register"
                    className="text-blue-600 hover:text-blue-800 hover:underline transition-colors duration-300 text-center font-bold"
                >
                    Register
                </Link>
            </div>
        </form>
      </div>
    </div>
  )
}

export default Login;