import React from "react";
import Countdown from "./countdown";
import { GrClose } from "react-icons/gr";
import { MdPhotoCamera } from "react-icons/md";

const PopupForme = ({ handleFormClose, handleFormSave }) => {
  return (
    <main className="  bg-[#D9D9D9] absolute h-[100vh] w-full top-0 left-0  grid   md:bg-inherit md:relative md:h-full    md:px-24    md:items-center">
      <div className=" grid">
        <section className="bg-[#D9D9D9]  rounded-md px-4 py-12 md:py-8 md:p-40  grid md:gap-8 relative ">
          {/*  main contenair */}

          <div className=" absolute right-2 top-2 cursor-pointer">
            {/* close icon */}
            <span onClick={handleFormClose} className="text-3xl font-bold">
              <GrClose />
            </span>
          </div>

          <div className=" grid gap-2  text-center">
            {/* text contenair */}
            <h1 className=" text-4xl md:text-5xl font-bold">Get Your Ticket</h1>
            <p className="md:text-2xl">
              Another phrase that give explanation and clarify the context for
              those who came in without knowing what this plateform is for
            </p>
          </div>

          <form className="   grid md:grid-cols-2 gap-4 ">
            <label
              htmlFor="file-upload"
              className=" flex justify-center items-center   "
            >
              <span className="text-6xl h-40 w-40 md:h-full md:w-[80%]   bg-[#818181] rounded text-white flex items-center justify-center">
             
                <MdPhotoCamera />{" "}
              </span>
              <input type="file" 
              id="file-upload" 
              name="file-upload"
              className="hidden" />
            </label>

            <div className="grid  ">
              <label htmlFor="FirstName">
                <span>First Name</span>
                <input
                  type="text"
                  name="FirstName"
                  id="FirstName"
                  className=" bg-[#818181] rounded p-2 w-full text-white"
                />
              </label>

              <label htmlFor="LastName">
                <span>Last Name</span>
                <input
                  type="text"
                  name="LastName"
                  id="LastName"
                   className=" bg-[#818181] rounded p-2 w-full text-white"
                />
              </label>
              <div>
                {/* Main question label */}
                <label className="block font-medium mb-2">
                  How will you go to the concert location?
                </label>

                <div className="grid px-8">
                  {/* Radio Button 1 */}
                  <label className="flex gap-2 items-center">
                    <input
                      type="radio"
                      name="transportation"
                      id="own-vehicle"
                      value="own-vehicle"
                      className="text-white px-1"
                    />
                    <small>I have my own vehicle</small>
                  </label>

                  {/* Radio Button 2 */}
                  <label className="flex gap-2 items-center">
                    <input
                      type="radio"
                      name="transportation"
                      id="concert-bus"
                      value="concert-bus"
                       className="text-white px-1"
                    />
                    <small>I need the concert bus</small>
                  </label>
                </div>
              </div>

              <label htmlFor="PhoneNumber">
                <span>Phone Number</span>
                <input
                  type="text"
                  name="PhoneNumber"
                  id="PhoneNumber"
                  className=" bg-[#818181] rounded p-2 w-full text-white"
                 
                />
              </label>
            </div>

            <div className=" md:col-span-2 flex justify-center items-center">
              <button
                className="px-8 py-2 bg-black text-white rounded-md"
                onClick={handleFormSave}
              >
                Save
              </button>
            </div>
          </form>
        </section>

        <div className="hidden md:block">
          <Countdown  />
        </div>
      </div>
    </main>
  );
};

export default PopupForme;
