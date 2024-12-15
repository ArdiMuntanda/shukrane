import React, { useEffect, useRef, useState } from "react";
import Header from "../components/Header";
import Countdown from "../components/Countdown";
import OwnerForm from "../components/OwnerForm";
import { supabase } from "../supabase/supabaseClient";
import Button from "../components/Button";
import PopUp from "../components/Popup";
import { BsFillTicketPerforatedFill } from "react-icons/bs";
import { MdInfo } from "react-icons/md";
import TicketDownload from "../components/TicketDownload";
import { MutatingDots } from "react-loader-spinner";
import Flyer from "../components/Flyer";


const Home = () => { 
    const [loading, setLoading] = useState(false);
    const [event, setEvent] = useState({}); 
    const [popUp, setPopup] = useState(false); 
    const [owner, setOwner] = useState(null); 
    const [ticket, setTicket] = useState(null);
    const [hideButtons, setHideButtons] = useState(false);
    const [flyer, setFlyer] = useState(false)
  
  useEffect(() => {
    setLoading(true); 

    supabase.from('events').select("*").limit(1).order("id",{ascending: false}).then(({data}) => {
        setEvent(data[0]); 
        setLoading(false)
    }).catch((error) => {
        console.log(error); 
    })
  }, [event.nbr_ticket])

  return (
    <>
        <Header show={popUp||flyer ? false : true} />
            {loading ? <MutatingDots
            visible={true}
            height="100"
            width="100"
            color="#fff"
            secondaryColor="#fff"
            radius="12.5"
            ariaLabel="mutating-dots-loading"
            wrapperClass="m-auto w-[100%] h-[100vh] flex justify-center items-center"
            /> : <>
            <section className="mb-[5%] md:mt-[15%] absolute bottom-10 w-[100%] z-0">
            <div className="text-center w-[90%] md:w-[60%] m-auto mt-[10%] md:mt-[10%] ">
                <h1 className="text-3xl md:text-5xl text-white font-extrabold mb-4  m-auto">{event.slogan}</h1>
                <p className="text-lg md:text-xl text-white  opacity-70">{event.description}</p>
            </div>
            <div className="w-[90%] md:w-[60%] m-auto flex flex-col items-center rounded bg-white py-3 mt-10 shadow-md md:flex-row md:justify-around" >
                
                <div className="md:w-[50%] md:text-center">
                    <h2 className="font-extrabold text-4xl md:text-7xl text-center">{event.nbr_ticket}</h2>
                    <p >Tickets remaining</p>
                </div>
                <div className="flex flex-col items-center">
                
                    {!hideButtons ? <>
                        <p className="text-center">Tickets are free, but the places are limited</p>
                        <Button text="Grab Your Ticket" variant="filled" action={() => setPopup(true)} iconComponent={<BsFillTicketPerforatedFill />}  color="#754FA0" />
    
                    </>
                    
                    : <p>
                        Ticket will be available on <strong>{new Date(event.date).toDateString()}</strong> 
                    </p>


                    }
                    <Button text="Get More Info" variant="outlined" action={() => setFlyer(true)} iconComponent={<MdInfo />} color="#754FA0" />
                    </div>
                <div>

                </div>
                
            </div>

            {!hideButtons && <Countdown date={event?.date}  hideButtons={setHideButtons}/>}
        </section>
        <PopUp isOpen={popUp} trigger={setPopup} >
            {
            !owner && !ticket 

            ?  <OwnerForm event_id={event.id} remainingTicket={event.nbr_ticket} ownerSetter={setOwner}  ticketSetter={setTicket} /> 

            :<TicketDownload event={event} ticket={ticket} owner={owner} /> } 

        </PopUp>
        <PopUp isOpen={flyer} trigger={setFlyer} >
                <Flyer flyer={event.flyer} />
        </PopUp>
        </>}
        

    
    </>
  );
};

export default Home;
