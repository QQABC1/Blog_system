import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white shadow-md shadow-gray-200 py-6 border-t border-gray-100">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap">
          {/* About section */}
          <div className="w-full md:w-1/3 mb-6 md:mb-0">
            <h5 className="text-lg font-medium mb-3 text-gray-800 tracking-wide">About Us</h5>
            <p className="text-gray-600 text-sm leading-relaxed">
              Our blog is dedicated to sharing insights and knowledge across various categories including art, science, technology, cinema, design, and food.
            </p>
          </div>
          
          {/* Contact Info */}
          <div className="w-full md:w-1/3 mb-6 md:mb-0 md:px-6">
            <h5 className="text-lg font-medium mb-3 text-gray-800 tracking-wide">Contact Info</h5>
            <p className="text-gray-600 text-sm mb-1">Email: info@blogname.com</p>
            <p className="text-gray-600 text-sm mb-1">Phone: +1 (123) 456-7890</p>
            <p className="text-gray-600 text-sm">Address: 123 Blog Street, City, Country</p>
          </div>
          
          {/* Categories */}
          <div className="w-full md:w-1/3">
            <h5 className="text-lg font-medium mb-3 text-gray-800 tracking-wide">Categories</h5>
            <div className="text-gray-600 text-sm">
              <p className="mb-1">ART • SCIENCE • TECHNOLOGY</p>
              <p>CINEMA • DESIGN • FOOD</p>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-gray-200 mt-6 pt-6">
          <div className="text-center">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} Blog Name. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;