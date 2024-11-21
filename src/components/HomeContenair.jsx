import React from 'react'
import { HiTicket } from "react-icons/hi2";
import { IoIosInformationCircle } from "react-icons/io";
import Countdown from './countdown';
import PropTypes from 'prop-types';



const HomeContenair = ({ handleGrabTicket,handleMoreInfo}) => {
  return (
    <main className= " grid  h-full   text-center items-center">
        {/* Description Section */}
        <section className="w-full grid  pb-2  md:pb-4 md:gap-4   text-center ">
          <h1 className=" text-4xl lg:text-8xl font-extrabold text-center">
            A phrase that grabs the attention of the visitor
          </h1>
          <p className="md:text-3xl">
            Another phrase that explains and clarifies the context for those who
            came in without knowing what this platform is for.
          </p>
        </section>

        {/* Ticket Info Section */}
        <section className="w-full">
          <div className="w-full grid md:grid-cols-2 justify-center items-center bg-gray-300 md:pl-24 p-8 rounded-md">
          
            <div className='text-center'>
              <h1 className="font-bold text-8xl">
                250  
                 {/* Ticket remaining */}
                </h1>
              <span>Tickets remaining</span>
            </div>

            {/* Buttons Section */}
            <div className="grid md:grid-cols-1 gap-2">
              {/* Static Message */}
              <article className="text-left md:order-1">
                <span>The tickets are free but limited</span>
              </article>

              {/* Action Buttons */}
              <article className="grid grid-cols-1 md:grid-cols-2 gap-4 md:order-2 order-first">
                <button
                  className="py-2 flex justify-evenly items-center bg-black text-white"
                  onClick={handleMoreInfo}
                >
                  <span className="text-3xl">
                    <IoIosInformationCircle />
                  </span>
                  <span>More info</span>
                </button>
                <button
                  className="py-2 flex justify-evenly items-center bg-black text-white"
                  onClick={handleGrabTicket}
                  
                >
                  <span className="text-3xl">
                    <HiTicket />
                  </span>
                  <span>Grab your ticket</span>
                </button>
              </article>
            </div>
          </div>

          {/* Countdown Timer */}
          <Countdown  />
        </section>
      </main>

  )
}
HomeContenair.prototype={
  RemainingTicket:PropTypes.number
}

export default HomeContenair