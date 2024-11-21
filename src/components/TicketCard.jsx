import React from "react";
import { FaLocationDot } from "react-icons/fa6";
import { BsQrCode } from "react-icons/bs";

const TicketCard = ({ticketNumber}) => {
  return (
    <div className="flex justify-around items-center     bg-[#818181] rounded-md   h-40 w-full">
      <div className=" text-5xl md:text-7xl text-white  p-1">
        {/* qr code */}
        <BsQrCode />
      </div>
      <div className="  ">
        <div className="">
          {/* identity */}
          <h2 className="flex gap-4 text-xs md:text-base  font-bold ">
            <span>Firstname</span>
            <span>Lastname</span>
          </h2>
          <p className="text-xs md:text-base">Nationality</p>
          <p className="text-xs md:text-base"> Phone Number</p>
        </div>
      </div>
      <div className="  grid md:gap-3 ">
        <div className=" grid justify-startw-full items-center">
          <span className=" border-2 border-black text-center md:text-3xl font-bold">
            15:30
          </span>
        </div>
        <div className="flex items-center  text-wrap">
          <span className="text-2xl">
            <FaLocationDot />
          </span>
          <span className="text-xs md:text-base">
            The location <br />
            of the event here{" "}
          </span>
        </div>
      </div>
      <div className="flex justify-between h-full">
        <div className="border-2 border-dashed  " />
        <h1 className="  flex items-center  rotate-[-90deg] text-xl md:text-3xl font-bold ">
          {/* ticket number */}
          
          {ticketNumber}
        </h1>
      </div>
    </div>
  );
};

export default TicketCard;
