import React from "react";
import { GiCancer } from "react-icons/gi";

const Navbar = () => {
  return (
    <nav className="bg-gray-800 text-white fixed w-full z-50 shadow">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between">
        
          <div className="flex space-x-4">
          
            <a href="#hero" className="flex items-center py-5 gap-2 px-2 text-xl font-bold">
             <GiCancer/> Cancer Awareness  <GiCancer/>
            </a>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
