import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Button from '../components/Button'
import { useParams } from 'react-router-dom'
import getTicketFromCode from '../supabase/extractTicketCode'
import getOwner from '../supabase/getOwner'
import { MdDownload } from 'react-icons/md'
import { supabase } from '../supabase/supabaseClient'
import extractDate from '../utils/dateFormat'

const TicketCheck = () => {

  const [ticket, setTicket] = useState(); 
  const [owner, setOwner] = useState(); 
  const {ticketNumber} = useParams();
  const [msg, setMsg] = useState("")
  const [event, setEvent] = useState(); 
  const [ticketRank, setTicketRank] = useState()

  useEffect(() => {
    getTicketFromCode(ticketNumber).then((res) => {
        if (!res.status) {
            console.log(res.error)
            setMsg(res.error); 
        }else {
            console.log(res.data.ticket)
            setTicket(res.data.ticket);
            setTicketRank(res.data.rank)
            supabase.from('events').select("*").eq("id", res.data.ticket.event_id).then(({data}) => {
                setEvent(data[0]); 
            }).catch((error) => {
                console.log(error); 
                setMsg(error)
            })
            getOwner(res.data.ticket.owner_id).then((result) => {
                if (!result.status) {
                    console.log(result.error)
                    setMsg(result.error); 
                } else {
                    setOwner(result.data); 
                }
            })
        }
    })
  }, [])

  return (<>
        <Header />
        <div className="text-center">
          <h1 className=" text-4xl md:text-5xl font-bold mt-4 mb-6">Ticket information</h1>
          <section>
            <img src={owner?.photo} alt={owner?.firstname} className='h-40 w-40 rounded m-auto my-6'/>
            <ul className=''>
                <li className='text-lg font-bold'>{owner?.firstname + " " +owner?.lastname}</li>
                <li className='text-lg'>{owner?.tel}</li>
            </ul>
            <p className="md:text-2xl">    Ticket acquired on {extractDate(ticket?.created_at)}      </p>
          </section>
        {ticket && 
          <section className='flex items-center justify-between bg-gray-500 rounded-lg my-8'>
            <div className='flex justify-between items-center border-r-2 border-dashed py-3 px-2'>
                <div className='bg-white rounded  p-2'>
                    <img src={ticket?.qr} alt="ticket qr code" className='w-[100%]'/>
                </div>
                <ul className='text-left mx-2'>
                    <li className='text-xl font-bold'>{owner?.firstname}</li>
                    <li className='text-xl font-bold'>{owner?.lastname}</li>
                    <li>{owner?.tel}</li>
                </ul>
                <aside>
                    <div>{extractDate(event?.date)}</div>
                    <div>location</div>
                </aside>

            </div>
            <div className='-rotate-90 text-4xl font-extrabold'>
                {ticketRank}
            </div>
          </section>
        }


        </div>
    </>
  )
}

export default TicketCheck