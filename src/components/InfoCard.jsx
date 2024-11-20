import React from "react";

const InfoCard = ({ handleModify }) => {
  return (
    <div className="  grid  grid-cols-2  md:grid-cols-3   px-4 items-center md:px-0 ">
      {/* infos */}
      <div className="w-[115px] h-[142px] bg-[#818181] rounded-md">
        {/* photo */}
      </div>

      <div className="py-8  flex gap-16">
        <div className=" ">
          {/* identity */}
          <h2 className="flex gap-4">
            <span>Firstname</span>
            <span>Lastname</span>
          </h2>
          <p>Nationality</p>
          <p> Phone Number</p>
        </div>

       
      </div>

      {handleModify && (
          <div className=" col-span-2 md:col-span-1 text-center">
            {/* modify button */}
            <button
              className="px-8 py-2 bg-black text-white rounded-md"
              onClick={handleModify}
            >
             
              modify
            </button>
          </div>
        )}
    </div>
  );
};

export default InfoCard;
