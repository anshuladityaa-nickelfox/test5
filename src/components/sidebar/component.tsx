'use client';

import { useState } from 'react';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="flex flex-col h-screen w-64 bg-gray-200 p-4">
      <button
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        onClick={handleToggle}
      >
        Toggle
      </button>
      {isOpen && (
        <ul className="list-none mt-4">
          <li className="py-2 hover:bg-gray-300">Item 1</li>
          <li className="py-2 hover:bg-gray-300">Item 2</li>
          <li className="py-2 hover:bg-gray-300">Item 3</li>
        </ul>
      )}
    </div>
  );
}
