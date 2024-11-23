import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF,FaYoutube,FaSquareInstagram } from "react-icons/fa6";


const Header = () => {
  return (
    <header className="flex justify-between items-center  py-4">
        <h1 className="text-2xl md:text-3xl font-extrabold mx-4">SHUKRAN</h1> 

      <ul className="flex justify-between w-[40%] md:w-[15%] mx-4">
        <li className="w-10 h-10 bg-white shadow-md rounded-full flex justify-center items-center text-2xl"><FaFacebookF /></li>
        <li className="w-10 h-10 bg-white shadow-md rounded-full flex justify-center items-center text-2xl"><FaYoutube /></li>
        <li className="w-10 h-10 bg-white shadow-md rounded-full flex justify-center items-center text-2xl"><FaSquareInstagram /></li>
      </ul>
    </header>
  );
};

export default Header;
