import React, { useState } from "react";
import { MdPhotoCamera, MdSave } from "react-icons/md";
import Button from "./Button";
import {createOwner} from "../supabase/newOwner";
import PropTypes from "prop-types";
import {uploadImage} from "../supabase/saveImage";
import {newTicket} from "../supabase/newTicket";
import { updateTicketCount } from "../supabase/ticketCount";



const OwnerForm = ({event_id, remainingTicket, ownerSetter, ticketSetter}) => {
  const [owner, setOwner] = useState({
    firstName: "", 
    lastName: "", 
    bus: false,  
    photo: "", 
    tel: ""
  })

 async function handleSave(e) {
    e.preventDefault(); 
    const image = await uploadImage(remainingTicket, owner.photo); 

    if (image.status) {
      const tOwner = await createOwner(owner.firstName, owner.lastName, image.data, owner.tel); 
      console.log(tOwner)
      if (tOwner.status) {
        console.log(tOwner.data); 
          const ticket= await newTicket(event_id, owner.bus,false, tOwner.data.id, remainingTicket); 
          if (ticket.status) {
            console.log(ticket.data)
            const count = await updateTicketCount(event_id); 
            if (count.status) {
              console.log(count.data[0])
              ticketSetter(ticket.data[0]); 
              ownerSetter(tOwner.data); 
            } else {
              console.log(count.error)
            }
          } else {
            console.log(ticket.error)
          }
        
  
      } else {
        console.log(tOwner.error)
      }
    } else {
      console.log(image.error)
    }
    
    
    
    
  }

  function onFormChange (e) {
    const {name, value} = e.target; 
    setOwner((prev) => {
      return {
        ...prev, 
        [name]: value
      }
    })
  }

  function onFileChange(e) {
    console.log(e.target.files[0])
    setOwner(prev => {
      return {
        ...prev, 
        photo: e.target.files[0]
      }
    })
  }

  return (<>

          <div className="text-center">
            <h1 className=" text-4xl md:text-5xl font-bold mt-4 mb-6">Get Your Ticket</h1>
            <p className="md:text-2xl">
              Another phrase that give explanation and clarify the context for
              those who came in without knowing what this plateform is for
            </p>
          </div>

          <form className="    " encType="multipart/form-data" >
            <label htmlFor="file-upload" className=" flex justify-center items-center   ">
              <span className="text-6xl h-40 w-40  bg-[#818181] rounded text-white flex items-center justify-center my-10"> 
                <MdPhotoCamera /> 
              </span>
              <input type="file" id="file-upload" className="hidden" onChange={onFileChange} />
            </label>

            <div className="  ">
              
                <label htmlFor="firstName">
                  First name
                </label>
                <input
                  type="text"
                  name="firstName"
                  id="firstName"
                  className=" bg-[#818181] rounded py-2 w-full mb-4"
                  value={owner.firstName} onChange={onFormChange}
                />
             
                <label htmlFor="lastName">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  id="lastName"
                  className=" bg-[#818181] rounded py-2 w-full mb-4"
                  value={owner.lastName} onChange={onFormChange}
                />
                
                <div className="mb-4">
                  <p className="block font-medium mb-2">How will you go to the concert location?  
                  </p>
                  <div className="ml-4 mb-2">
                      <input 
                        type="radio" 
                        name="bus" 
                        id="own-vehicle" 
                        value={false} 
                        onChange={onFormChange}
                      />
                    <label className="ml-3" htmlFor="own-vehicule">I have my own vehicle</label>
                  </div>

                  <div className="ml-4">
                      <input 
                        type="radio" 
                        name="bus" 
                        id="concert-bus" 
                        value={true} 
                        onChange={onFormChange} 
                      />
                    <label className="ml-3" htmlFor="concert-bus">I need the concert bus</label>
                  </div>
                </div>

              <label htmlFor="tel">Phone Number</label>
                <input
                  type="text"
                  name="tel"
                  id="tel"
                  className=" bg-[#818181] rounded py-2 w-full mb-4"
                  value={owner.tel} onChange={onFormChange}
                />
            </div>

            <div className=" flex justify-center ">
              <Button text="save" variant="filled" color="black" iconComponent={<MdSave />} action={handleSave} />
            </div> 
          </form>

  
          </>
  );
};


OwnerForm.propTypes = {
  event_id: PropTypes.number, 
  remainingTicket: PropTypes.number,
  ownerSetter: PropTypes.func, 
  ticketSetter: PropTypes.func 
}
export default OwnerForm;
