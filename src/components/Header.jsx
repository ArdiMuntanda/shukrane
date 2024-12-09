import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF,FaYoutube,FaSquareInstagram, FaInstagram } from "react-icons/fa6";
import logo from '../assets/shukran logo.svg'
import PropTypes from "prop-types";


const Header = ({show=true}) => {
  return (
    <header className={` ${show ? 'flex' : 'hidden'} md:flex  justify-between items-center  py-4 z-50 absolute w-[100%]`} >
        <h1 className="mx-4 md:mx-8 ">
            <img src={logo} alt="shukran logo" className="h-16" />
        </h1> 

      <ul className="flex justify-between w-[40%] md:w-[15%] mx-4 md:mx-8 text-white">
        <li className="w-10 h-10 bg-sk-yellow shadow-md rounded-full flex justify-center items-center text-2xl"><FaFacebookF /></li>
        <li className="w-10 h-10 bg-sk-yellow shadow-md rounded-full flex justify-center items-center text-2xl"><FaYoutube /></li>
        <li className="w-10 h-10 bg-sk-yellow shadow-md rounded-full flex justify-center items-center text-2xl"><FaInstagram /></li>
      </ul>
    </header>
  );
};

Header.propTypes = {
  show: PropTypes.bool,
}
export default Header;
