import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF,FaYoutube,FaSquareInstagram } from "react-icons/fa6";


const Header = () => {
  return (
    <div className="flex justify-between items-center  relative ">
      {/* logo */}
      <div>
        <h1 className="h-10 w-10 rounded-full">Logo</h1> {/* You can replace this with an actual logo */}
      </div>

      {/* navigation */}
      <ul className="flex space-x-4 md:space-x-12">
        <li className="w-10 h-10 bg-[#D9D9D9] rounded-full flex justify-center items-center text-2xl"><FaFacebookF /></li>
        <li className="w-10 h-10 bg-[#D9D9D9] rounded-full flex justify-center items-center text-2xl"><FaYoutube /></li>
        <li className="w-10 h-10 bg-[#D9D9D9] rounded-full flex justify-center items-center text-2xl"><FaSquareInstagram /></li>
      </ul>
    </div>
  );
};

export default Header;
