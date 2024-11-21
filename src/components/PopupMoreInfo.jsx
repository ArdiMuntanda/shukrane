import React from 'react'
import { GrClose } from "react-icons/gr";

const PopupMoreInfo = ({handleMoreInfoClose}) => {
  return (
    <main className="bg-[#D9D9D9] absolute h-[100vh] w-full top-0 left-0  grid   md:bg-inherit md:relative md:h-full    md:px-24    md:items-center overflow-hidden">
      <section className="grid">
        <div className="    bg-[#D9D9D9]  rounded  py-12 md:py-8 md:p-40  grid md:gap-8 relative">
            <div className=" absolute right-2 top-2 cursor-pointer">
              {/* close icon */}
              <span
                onClick={handleMoreInfoClose}
                className="text-3xl font-bold"
              >
                <GrClose />
              </span>
            </div>
            {/* content */}
            
            <div>

              <h1>more info</h1>
            </div>
         

        
        </div>
       
      </section>
    </main>
  )
}

export default PopupMoreInfo