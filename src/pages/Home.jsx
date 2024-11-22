import React, { useEffect, useRef, useState } from "react";
import Header from "../components/Header";
import Countdown from "../components/countdown";
import OwnerForm from "../components/OwnerForm";
import { supabase } from "../supabase/supabaseClient";
import Button from "../components/Button";
import PopUp from "../components/Popup";
import { BsFillTicketPerforatedFill } from "react-icons/bs";
import { MdInfo } from "react-icons/md";
import TicketDownload from "../components/TicketDownload";
import getTicketFromCode from "../supabase/extractTicketCode";
import getOwner from "../supabase/getOwner";


const Home = () => { 
    const [event, setEvent] = useState({}); 
    const [popUp, setPopup] = useState(false); 
    const [owner, setOwner] = useState(null); 
    const [ticket, setTicket] = useState(null);
  
  useEffect(() => {
    

    supabase.from('events').select("*").limit(1).order("id",{ascending: false}).then(({data}) => {
        setEvent(data[0]); 
    }).catch((error) => {
        console.log(error); 
    })
  }, [event.nbr_ticket])

  return (
    <>
        <Header />
        
        <section>
            <div className="text-center w-[90%] m-auto mt-[50%]">
                <h1 className="text-4xl font-extrabold mb-4">{event.slogan}</h1>
                <p className="text-xl">{event.description}</p>
            </div>
            <div className="w-[90%] m-auto flex flex-col items-center rounded bg-white py-3 mt-10 shadow-md" >
                <div>
                    <h2 className="font-extrabold text-4xl text-center">{event.nbr_ticket}</h2>
                    <p>Tickets remaining</p>
                </div>
                <div className="flex flex-col items-center">
                    <Button text="Grab Your Ticket" variant="filled" action={() => setPopup(true)} iconComponent={<BsFillTicketPerforatedFill />}  color="black" />

                    <Button text="Get More Info" variant="filled" action={() => setPopup(true)} iconComponent={<MdInfo />} color="black"/>
                </div>
                <p>Tickets are free, but the places are limited</p>
                <div>

                </div>
            </div>

            <Countdown date="2024-11-20"  />
        </section>
        <PopUp isOpen={popUp} trigger={setPopup} >
            {
            !owner && !ticket 

            ?  <OwnerForm event_id={event.id} remainingTicket={event.nbr_ticket} ownerSetter={setOwner}  ticketSetter={setTicket} /> 

            :<TicketDownload event={event} ticket={ticket} owner={owner} /> } 

        </PopUp>
    
    </>
  );
};

export default Home;
