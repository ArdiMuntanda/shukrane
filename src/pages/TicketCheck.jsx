import React from 'react'
import Header from '../components/Header'
import TicketCard from '../components/TicketCard'
import InfoCard from '../components/InfoCard'
import CheckTicketInfonContenair from '../components/CheckTicketInfonContenair'

const TicketCheck = () => {
  const buttonTitle= 'View the ticket'
  const HeaderTitle="ticket infromation"
  const ParagraphDescrption="Another phrase that give explanation and clarify the context for those who came in without knowing what this plateform is for"
  return (
    <>
    <div className=' hidden md:block'>
    <Header />
    </div>
   
   <CheckTicketInfonContenair buttonTitle={buttonTitle} HeaderTitle={HeaderTitle} ParagraphDescrption={ParagraphDescrption}  />
    
    
    </>
  )
}

export default TicketCheck