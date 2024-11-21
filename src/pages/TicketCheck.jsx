import React, { useState } from 'react'
import Header from '../components/Header'
import TicketCard from '../components/TicketCard'
import InfoCard from '../components/InfoCard'
import CheckTicketInfonContenair from '../components/CheckTicketInfonContenair'
import PopupTicketView from '../components/PopupTicketView'
import { useParams } from "react-router-dom";

const TicketCheck = () => {
  const buttonTitle= 'View the ticket'
  const HeaderTitle="ticket infromation"
  const ParagraphDescrption="Another phrase that give explanation and clarify the context for those who came in without knowing what this plateform is for"
  const [view,setView]=useState("defaultView")
  const handleViewTicket=()=>setView("ticketView")
  const handleViewClose=()=>setView("defaultView")
  // get the ticket number
  const { ticketNumber } = useParams();
  
  return (
    <>
  
    {view==="defaultView" &&(<CheckTicketInfonContenair buttonTitle={buttonTitle} HeaderTitle={HeaderTitle} ParagraphDescrption={ParagraphDescrption} handleViewTicket={handleViewTicket} ticketNumber={ticketNumber}  />
    )

    }
    {
      view==="ticketView" &&(<PopupTicketView  handleViewClose={handleViewClose} ticketNumber={ticketNumber} />)
    }
   
    
    </>
  )
}

export default TicketCheck