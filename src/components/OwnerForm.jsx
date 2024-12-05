import React, { useEffect, useState } from "react";
import { MdEdit, MdPhotoCamera, MdSave } from "react-icons/md";
import Button from "./Button";
import {createOwner} from "../supabase/newOwner";
import PropTypes from "prop-types";
import {uploadImage} from "../supabase/saveImage";
import {newTicket} from "../supabase/newTicket";
import { updateTicketCount } from "../supabase/ticketCount";
import { MutatingDots } from "react-loader-spinner";



const OwnerForm = ({event_id, remainingTicket, ownerSetter, ticketSetter}) => {
  const [loading, setLoading] = useState(false);
  const [owner, setOwner] = useState({
    firstName: "", 
    lastName: "", 
    bus: false,  
    photo: "", 
    tel: ""
  }); 

  useEffect(() => {
    ownerSetter(null)
    ticketSetter(null)
  }, [])
  const [imagePreview, setImagePreview] = useState(null);

 async function handleSave(e) {
    e.preventDefault(); 
    setLoading(true); 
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
              setLoading(false)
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
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
            setImagePreview(reader.result);
        };
        reader.readAsDataURL(file);
    }
    setOwner(prev => {
      return {
        ...prev, 
        photo: e.target.files[0]
      }
    })
  }

  return (<>
          
          <div className="text-center md:w-[80%] m-auto mb-6">
            <h1 className=" text-4xl md:text-3xl font-bold mt-4 mb-3">Get Your Ticket</h1>
            <p className="md:text-lg">
              Another phrase that give explanation and clarify the context for
              those who came in without knowing what this plateform is for
            </p>
          </div>

          <form className="md:flex md:items-start    " encType="multipart/form-data" >
          <section className="md:w-[55%] mb-4 ">
            <label htmlFor="file-upload" className=" flex justify-center items-center   bg-[#818181] rounded text-white  mt-10 mb-2 text-6xl h-48 w-40 md:w-[65%] md:h-[70%] m-auto cursor-pointer overflow-hidden relative">
                {imagePreview ? <><img src={imagePreview} alt="ticket owner photo" className="w-[100%]"/>
                <div className="bg-white text-black absolute bottom-3 right-3 rounded-full shadow-md p-2 opacity-80 hover:opacity-1">

                  <MdEdit size={24}/>
                </div>
                </>
                
                :<MdPhotoCamera className="my-24"/>}
                 

              <input type="file" id="file-upload" className="hidden" onChange={onFileChange} required />
            </label>
            <h3 className="text-center w-[90%] m-auto">
              <label htmlFor="file-upload" className="cursor-pointer text-sm">Une Photo claire permettant de vous identifier</label></h3>
          </section>
          <section className="m-auto">
            <div className=" m-auto ">
              
                <label htmlFor="firstName">
                  First name
                </label>
                <input
                  type="text"
                  name="firstName"
                  id="firstName"
                  className=" bg-transparent border-solid border  border-gray-500 px-4  rounded py-2 w-full mb-4"
                  value={owner.firstName} onChange={onFormChange}
                  required
                  placeholder="Your First Name"
                />
             
                <label htmlFor="lastName">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  id="lastName"
                  className=" bg-transparent border-solid border  border-gray-500 px-4 rounded py-2 w-full mb-4"
                  value={owner.lastName} onChange={onFormChange} required
                  placeholder="Your Last Name"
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
                  className=" bg-transparent border-solid border  border-gray-500 px-4 rounded py-2 w-full mb-4"
                  value={owner.tel} onChange={onFormChange}
                  placeholder="Your Phone Number"
                />
            </div>

          </section>


          </form>
            <div className=" flex justify-center ">
              <Button text="save" variant="filled" color="#754FA0" iconComponent={!loading ? <MdSave /> : <MutatingDots
            visible={true}
            height="100"
            width="100"
            color="#fff"
            secondaryColor="#fff"
            radius="12.5"
            ariaLabel="mutating-dots-loading"
            />} action={handleSave} />
            </div> 

  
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
