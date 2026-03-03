'use client';


export default function Footer() {
  return (
    <footer className="bg-gray-200 text-gray-600 p-4 text-center">
      <div className="container mx-auto">
        <p className="text-sm">Copyright 2024</p>
        <ul className="flex justify-center space-x-4">
          <li>
            <a href="#" className="text-gray-600 hover:text-gray-800">
              About
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-600 hover:text-gray-800">
              Contact
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-600 hover:text-gray-800">
              Terms
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
