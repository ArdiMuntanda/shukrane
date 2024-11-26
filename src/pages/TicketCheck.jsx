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
            color="#000"
            secondaryColor="#000"
            radius="12.5"
            ariaLabel="mutating-dots-loading"
            wrapperClass="m-auto w-[100%] h-[100vh] flex justify-center items-center"
            /> : <>
        <div className="text-center h-[100%] overflow-auto pb-14">
          <h1 className=" text-3xl md:text-4xl font-bold mt-4 mb-6">Ticket information</h1>
          <section>
            <img src={owner?.photo} alt={owner?.firstname} className='h-40 w-40 rounded m-auto my-2'/>
            <ul className=''>
                <li className='text-lg font-bold'>{owner?.firstname + " " +owner?.lastname}</li>
                <li className='text-lg'>{owner?.tel}</li>
            </ul>
            <p className="md:text-md">    Ticket acquired on <strong>{extractDate(ticket?.created_at)}</strong>       </p>
          </section>
        {ticket && 
          <section className='md:w-[65%] m-auto flex items-center justify-between bg-gray-500 rounded-lg my-8 px-4 '>
            <div className='flex justify-left items-center border-r-2 border-dashed py-3 pr-2 w-[95%] '>
                <div className='bg-white rounded  p-1  mr-2'>
                    <img src={ticket.qr} alt="ticket qr code" className='w-[100%]'/>
                </div>
                <ul className='text-left mx-4'>
                    <li className='text-[1rem] font-bold'>{owner?.firstname}</li>
                    <li className='text-[1rem] font-bold'>{owner?.lastname}</li>
                    <li className='text-[.7rem]'>{owner?.tel}</li>
                </ul>
                <aside className='sm:text-[.7rem] mx-4 md:mx-10 w-[20%] '>
                    <div>{extractDate(event?.date)}</div>
                    <div>location</div>
                    <div>{ticket.bus ? <><IoMdBus size={40}/> </> : null}</div>
                </aside>

            </div>
            <div className='-rotate-90 text-4xl text-center font-extrabold '>
                {event.nbr_ticket + 1}
            </div>
          </section>
        }


        </div>
        </>}
    </>
  )
}

export default TicketCheck