import React from "react";
import TicketCard from "./TicketCard";
import { GrClose } from "react-icons/gr";

const PopupTicketView = ({handleViewClose,...rest}) => {
  return (
    <main className="bg-[#D9D9D9] absolute h-[100vh] w-full top-0 left-0  grid    items-center justify-center overflow-hidden ">
        <div className=" absolute right-10 top-10 cursor-pointer">
              {/* close icon */}
              <span
                onClick={handleViewClose}
                className="text-3xl font-bold"
              >
                <GrClose />
              </span>
            </div>
            <div className="relative flex  w-[600px] rotate-[-90deg]  lg:w-[1000px] md:rotate-1 "> <TicketCard ticketNumber={rest.ticketNumber} /> </div>
     
    </main>
  );
};

export default PopupTicketView;
