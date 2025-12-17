import React, { useState, useContext} from 'react';
import { Link } from 'react-router-dom';
import logo from "../assets/logo.png"; // Replace with the actual path to your logo image
import { AuthContext } from "../context/authContext"
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { currentUser, logout } = useContext(AuthContext);
  return (
    <nav className='bg-white shadow-md py-4 px-6 sticky top-0 z-10'>
      <div className='container mx-auto flex flex-wrap items-center justify-between'>
        {/* Logo */}
        <div className='flex items-center ml-[-2px]'>
            <img src={logo || "/placeholder.svg"} alt='Logo' className='w-[50px] h-[50px] rounded-full object-cover shadow-sm border-2 border-gray-100 transition-transform duration-300 hover:scale-105' />
      </div>

        {/* Mobile menu button */}
        <button 
          className='md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100 focus:outline-none'
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        {/* Navigation Links */}
        <div className={`${isMenuOpen ? 'block' : 'hidden'} w-full md:flex md:items-center md:w-auto md:justify-between`}>
          <div className='flex flex-col md:flex-row md:space-x-8 mt-4 md:mt-0'>
            <Link to='/?cat=art' className='text-gray-700 hover:text-blue-600 font-medium tracking-wide text-sm py-2 md:py-0 border-b md:border-b-0 border-gray-200'>
              <h6 className="uppercase">ART</h6>
            </Link>
            <Link to='/?cat=science' className='text-gray-700 hover:text-blue-600 font-medium tracking-wide text-sm py-2 md:py-0 border-b md:border-b-0 border-gray-200'>
              <h6 className="uppercase">SCIENCE</h6>
            </Link>
            <Link to='/?cat=technology' className='text-gray-700 hover:text-blue-600 font-medium tracking-wide text-sm py-2 md:py-0 border-b md:border-b-0 border-gray-200'>
              <h6 className="uppercase">TECHNOLOGY</h6>
            </Link>
            <Link to='/?cat=cinema' className='text-gray-700 hover:text-blue-600 font-medium tracking-wide text-sm py-2 md:py-0 border-b md:border-b-0 border-gray-200'>
              <h6 className="uppercase">CINEMA</h6>
            </Link>
            <Link to='/?cat=design' className='text-gray-700 hover:text-blue-600 font-medium tracking-wide text-sm py-2 md:py-0 border-b md:border-b-0 border-gray-200'>
              <h6 className="uppercase">DESIGN</h6>
            </Link>
            <Link to='/?cat=food' className='text-gray-700 hover:text-blue-600 font-medium tracking-wide text-sm py-2 md:py-0 border-b md:border-b-0 border-gray-200'>
              <h6 className="uppercase">FOOD</h6>
            </Link>
          </div>

          <div className='flex flex-col md:flex-row md:items-center md:space-x-6 mt-6 md:mt-0 md:ml-8'>
          <span className='text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-700 font-semibold text-base md:text-sm tracking-wider py-2 md:py-0'>
            {currentUser?.user?.username}
          </span>
            {currentUser ? (
            <span className='text-red-500 hover:text-red-700 cursor-pointer font-medium py-2 md:py-0' onClick={logout}>Logout</span>
          ) : (
            <Link className="link" to="/login">
              Login
            </Link>
              )
            }
            <span className='border-2 border-blue-600 rounded-full hover:bg-blue-50 transition-colors duration-300 text-center mt-2 md:mt-0'>
              <Link to='/write' className='text-blue-600 font-medium text-sm px-5 py-2 inline-block'>
                Write
              </Link>
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;