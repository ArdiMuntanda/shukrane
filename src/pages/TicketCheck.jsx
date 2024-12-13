import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Button from '../components/Button'
import { useParams } from 'react-router-dom'
import getTicketFromCode from '../supabase/extractTicketCode'
import getOwner from '../supabase/getOwner'
import { MdDownload } from 'react-icons/md'
import { supabase } from '../supabase/supabaseClient'
import extractDate from '../utils/dateFormat'
import { MutatingDots } from 'react-loader-spinner'
import Ticket from '../components/Ticket'

const TicketCheck = () => {
    const [loading, setLoading] = useState(false);
  const [ticket, setTicket] = useState(); 
  const [owner, setOwner] = useState(); 
  const {ticketNumber} = useParams();
  const [msg, setMsg] = useState("")
  const [event, setEvent] = useState(); 
  const [ticketRank, setTicketRank] = useState()

  useEffect(() => {
    setLoading(true); 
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
                setLoading(false)
            })
        }
    })
  }, [])

  return (<>
        <Header />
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
        <div className="text-center  overflow-auto py-8 absolute md:w-[70%] w-[100%] ml-[50%] -translate-x-[50%] mt-24 h-[80%] rounded z-100 bg-white">
          <h1 className=" text-3xl md:text-4xl font-bold mt-4 mb-6">Ticket information</h1>
          <section>
            <img src={owner?.photo} alt={owner?.firstname} className='h-40 w-40 rounded m-auto my-2'/>
            <ul className=''>
                <li className='text-lg font-bold'>{owner?.firstname + " " +owner?.lastname}</li>
                <li className='text-lg'>{owner?.tel}</li>
            </ul>
            <p className="md:text-md">    Ticket acquired on <strong>{new Date(ticket?.created_at).toDateString()}</strong>       </p>
          </section>
        <section className='md:w-[65%] m-auto flex items-center justify-between rounded-lg my-8 px-4 '>
        {ticket && 
            
            <Ticket ticketRank={event.nbr_ticket + 1} qrCode={ticket.qr} bus={ticket.bus} />
        }
      </section>


        </div>
        </>}
    </>
  )
}

export default TicketCheck