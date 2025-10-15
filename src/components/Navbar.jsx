import React from "react";

const Navbar = () => {
  return (
    
    <nav className="flex justify-between items-center px-6 py-4 bg-transparent">
      <div className="flex space-x-8 font-semibold justify-center flex-1">
        <a href="#" className="hover:text-blue-600">
          Product
        </a>
        <a href="#" className="hover:text-blue-600">
          Features
        </a>
        <a href="#" className="hover:text-blue-600">
          Marketplace
        </a>
        <a href="#" className="hover:text-blue-600">
          Company
        </a>
      </div>

      <div>
        <button className="text-black px-4 py-2 rounded hover:text-blue-600">
          Log in →
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
