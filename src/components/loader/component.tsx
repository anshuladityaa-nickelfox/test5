'use client';


import { useState } from 'react';

export default function Loader() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="flex justify-center items-center h-screen">
      <div
        className="border-t-transparent border-t-4 border-b-transparent border-b-4 border-r-transparent border-r-4 border-l-transparent border-l-4 
        border-gray-200 rounded-full animate-spin h-20 w-20"
      />
    </div>
  );
}
