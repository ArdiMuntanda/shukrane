import PropTypes from 'prop-types'
import React from 'react'
import picture1 from "../assets/SHUKRAN ticket 1.png";
import picture2 from "../assets/SHUKRAN ticket 2.png";

function Ticket({ticketRank, qrCode, bus=false}) {
  return ( <>
        <div className='m-auto relative w-72 '>
            <img src={bus ? picture2 : picture1} alt="ticket design" className='w-100'/>
            <h2 className='text-4xl text-center font-extrabold absolute z-50 top-72 ml-[50%]  -translate-x-[50%] '>{ticketRank}</h2>
            <img src={qrCode} alt="Ticket qr code" className=' ml-[50%] -translate-x-[50%] w-28 absolute top-[70.5%] border-s-white bg-white p-2' />
        </div>
    </>
  )
}

Ticket.propTypes = {
    ticketRank : PropTypes.number, 
    qrCode: PropTypes.string, 
    bus: PropTypes.bool
}

export default Ticket