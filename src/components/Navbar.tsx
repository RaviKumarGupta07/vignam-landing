"use client";

import React from "react";
import Image from "next/image";

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50">
      {/* Subtle dotted background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.05)_1px,transparent_1px)] [background-size:20px_20px]" />

      {/* Navbar */}
      <nav className="relative flex justify-between items-center px-6 md:px-12 h-16 md:h-20 bg-white/80 backdrop-blur-md shadow-sm">
        {/* Logo */}
        <div className="flex items-center">
          <Image
            src="/assets/vignam_logo.png"
            alt="Vignam Logo"
            width={120}  // Adjust width as needed
            height={40}  // Adjust height as needed
            className="object-contain"
            priority
          />
        </div>

        {/* Links */}
        <div className="flex flex-row space-x-6 font-medium text-gray-700 text-sm overflow-x-auto">
          <a href="#Home" className="hover:text-blue-600 transition whitespace-nowrap">
            Home
          </a>
          <a href="#About" className="hover:text-blue-600 transition whitespace-nowrap">
            About
          </a>
          <a href="#Manufacturer" className="hover:text-blue-600 transition whitespace-nowrap">
            Manufacture
          </a>
          <a href="#GetInTouch" className="hover:text-blue-600 transition whitespace-nowrap">
            Get In Touch
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
