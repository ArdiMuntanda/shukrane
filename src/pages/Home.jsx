import React, { useState } from "react";
import Header from "../components/Header";
import Countdown from "../components/countdown";
import PopupForme from "../components/PopupForme";
import CheckTicketInfonContenair from "../components/CheckTicketInfonContenair";
import HomeContenair from "../components/HomeContenair";
import PopupMoreInfo from "../components/PopupMoreInfo";

const Home = () => {
 
  const buttonTitle= 'Download you ticket'
  const HeaderTitle="You just Got your ticket"
  const ParagraphDescrption="Another phrase that give explanation and clarify the context for those who came in without knowing what this plateform is for"

  const [view, setView] = useState("home"); // 'home', 'form', 'ticket'
  const handleGrabTicket = () => setView("form");
  const handleFormClose = () => setView("home"); // Return to home on form close
  const handleFormSave = () => setView("ticket"); // Show ticket info after saving form
  const handleTicketClose = () => setView("form"); // Return to form on ticket close
  const handleTicketDownload = () => setView("home"); // Stay on ticket info after download
  const handleMoreInfo=() => setView("MoreInfo"); // popup more info
  const handleMoreInfoClose=() => setView("home"); //  close popup more info

  const handleModify=()=>{

  }
  

  return (
    <div className="h-full grid ">
      {/* Header */}
    
      {/* Main Content */}
      {view === "home" && (
        <HomeContenair 
        handleGrabTicket={handleGrabTicket}
        handleMoreInfo={handleMoreInfo} //popup more info
         />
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
          handleModify={handleModify}
          // the ticket number must be dynamic
          ticketNumber={123}
          
        />
      )}
      { view==="MoreInfo" && (<PopupMoreInfo  handleMoreInfoClose ={handleMoreInfoClose} />)

      }
    </div>
  );
};

export default Home;
