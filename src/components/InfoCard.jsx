import React from "react";

const InfoCard = () => {
  return (
    <div className="  flex   gap-4 md:gap-16  px-4  md:px-0 ">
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

        <div className=" ">
          {/* modify button */}
          {/* <button className='px-4 py-1 bg-black text-white'> modify</button> */}
        </div>
      </div>
    </div>
  );
};

export default InfoCard;
