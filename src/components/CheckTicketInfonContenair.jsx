import React from "react";
import InfoCard from "./InfoCard";
import TicketCard from "./TicketCard";
import { GrClose } from "react-icons/gr";

const CheckTicketInfonContenair = ({ buttonTitle, ...rest }) => {
  return (
    <main className="bg-[#D9D9D9] absolute h-[100vh] w-full top-0 left-0  grid   md:bg-inherit md:relative md:h-full    md:px-24    md:items-center overflow-hidden">
      <section className="grid">
        <div className="    bg-[#D9D9D9]  rounded  py-12 md:py-8 md:p-40  grid md:gap-8 relative">
          {rest.IconView && (
            <div className=" absolute right-2 top-2 cursor-pointer">
              {/* close icon */}
              <span
                onClick={rest.handleTicketClose}
                className="text-3xl font-bold"
              >
                <GrClose />
              </span>
            </div>
          )}

          <div className=" grid   px-4 md:px-0 ">
            {/* text contrnair */}
            <h1 className="text-center text-[32px] font-bold">
              {rest.HeaderTitle}
            </h1>
            <p className="text-center  ">{rest.ParagraphDescrption}</p>
          </div>

          <InfoCard  handleModify={rest.handleModify}/>

          <TicketCard ticketNumber={rest.ticketNumber} />

          <div className="flex justify-center items-center">

            { buttonTitle ==="Download you ticket"?
            <button
              className="px-8 py-2 bg-black text-white rounded-md"
              onClick={rest.handleTicketDownload}
            >
              {buttonTitle}
            </button> :<button
              className="px-8 py-2 bg-black text-white rounded-md"
              onClick={rest.handleViewTicket}
            >
              {buttonTitle}
            </button>

            }
            
          </div>
        </div>
       
      </section>
    </main>
  );
};

export default CheckTicketInfonContenair;

