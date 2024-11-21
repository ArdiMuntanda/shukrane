import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF,FaYoutube,FaSquareInstagram } from "react-icons/fa6";


const Header = () => {
  return (
    <div className="flex justify-between items-center  relative ">
      {/* logo */}
      <div className=" flex items-center">
        <Link to="/"  className=" h-10 w-10  md:h-16 md:w-16  bg-[#D9D9D9] rounded-full"></Link> {/* You can replace this with an actual logo */}
      </div>

      {/* navigation */}
      <ul className="flex space-x-4 md:space-x-12 items-center">
        <li className="w-10 h-10 bg-[#D9D9D9] rounded-full flex justify-center items-center text-2xl hover:scale-[1.1]"><FaFacebookF /></li>
        <li className="w-10 h-10 bg-[#D9D9D9] rounded-full flex justify-center items-center text-2xl hover:scale-[1.1]"><FaYoutube /></li>
        <li className="w-10 h-10 bg-[#D9D9D9] rounded-full flex justify-center items-center text-2xl hover:scale-[1.1]"><FaSquareInstagram /></li>
      </ul>
    </div>
  );
};

export default Header;
