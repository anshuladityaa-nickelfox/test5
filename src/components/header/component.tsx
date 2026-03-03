'use client';


import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="flex justify-between items-center py-4 bg-gray-800 text-white">
      <span className="text-2xl font-bold">Logo</span>
      <button
        className="lg:hidden flex justify-center w-8 h-8 bg-gray-600 rounded"
        onClick={handleToggle}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 6h16M4 12h8m-8 6h16"
          />
        </svg>
      </button>
      <ul
        className={`lg:flex flex-grow justify-end lg:items-center lg:static absolute bg-gray-800 w-full top-14 lg:top-0 lg:w-auto lg:py-0 py-4 lg:pl-0 pl-4 transition-all duration-500 ease-in-out ${
          isOpen ? 'block' : 'hidden'
        }`}
      >
        <li className="lg:ml-6 lg:my-0 my-2">
          <a
            href="#"
            className="text-lg font-medium hover:text-gray-300 transition duration-200"
          >
            Home
          </a>
        </li>
        <li className="lg:ml-6 lg:my-0 my-2">
          <a
            href="#"
            className="text-lg font-medium hover:text-gray-300 transition duration-200"
          >
            About
          </a>
        </li>
      </ul>
    </nav>
  );
}
