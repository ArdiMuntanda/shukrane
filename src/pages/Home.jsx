import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Countdown from "../components/countdown";
import PopupForme from "../components/PopupForme";
import CheckTicketInfonContenair from "../components/CheckTicketInfonContenair";
import HomeContenair from "../components/HomeContenair";
import { supabase } from "../supabase/supabaseClient";

const Home = () => {
    const [event, setEvent] = useState({})

  const buttonTitle= 'Download you ticket'
  const HeaderTitle="You just Got your ticket"
  const ParagraphDescrption="Another phrase that give explanation and clarify the context for those who came in without knowing what this plateform is for"

  const [view, setView] = useState("home"); // 'home', 'form', 'ticket'
  const handleGrabTicket = () => setView("form");
  const handleFormClose = () => setView("home"); // Return to home on form close
  const handleFormSave = () => setView("ticket"); // Show ticket info after saving form
  const handleTicketClose = () => setView("form"); // Return to form on ticket close
  const handleTicketDownload = () => setView("home"); // Stay on ticket info after download
  
  useEffect(() => {
    supabase.from('events').select("*").limit(1).order("id",{ascending: false}).then(({data}) => {
        setEvent(data[0]); 
    }).catch((error) => {
        console.log(error); 
    })
  }, [event.nbr_ticket])

  return (
    <div className="h-full grid items-start gap-12">
      {/* Header */}
      <Header />

      {/* Main Content */}
      {view === "home" && (
        <HomeContenair handleGrabTicket={handleGrabTicket} title={event.slogan} description={event.description} nbr_ticket={event.nbr_ticket} />
      )}

      {view === "form" && (
        <PopupForme
          handleFormClose={handleFormClose} // Close form goes to home
          handleFormSave={handleFormSave} // Save form goes to ticket info
        />
      )}

      {view === "ticket" && (
        <CheckTicketInfonContenair
         buttonTitle={buttonTitle}
          HeaderTitle={HeaderTitle} 
          ParagraphDescrption={ParagraphDescrption}
          handleTicketClose={handleTicketClose} // Close ticket goes to form
          handleTicketDownload={handleTicketDownload} // Download ticket stays on ticket info
          IconView={view}
        />
      )}
    </div>
  );
};

export default Home;
