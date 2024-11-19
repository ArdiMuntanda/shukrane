import React, { useEffect, useState } from 'react'
import {supabase} from '../supabase/supabaseClient'

function Home() {
    const [event, setEvent] = useState({})
    useEffect(() => {
        fetchEvent(); 
    }, [])

    async function fetchEvent() {
        let {data,error} = await supabase.from('events').select("*").order('created_at', { ascending: false });
        if(data !== null) {
            setEvent(data[0]);
        } else {
            console.log(error)
        }
    }


  return (
    <>
        <h1>
            {event.name}
        </h1>
        <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&format=svg&data=ardi" alt="" />
        <a href="https://api.qrserver.com/v1/create-qr-code/?size=150x150&format=svg&data=ardi" download>download</a>

    </>
  )
}

export default Home