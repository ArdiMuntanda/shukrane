import {supabase} from './supabaseClient'; 

export  async function updateTicketCount(event_id) {
    const {data, error} = await supabase.from('events').select('nbr_ticket').eq("id", event_id); 
    if (error) {
        console.log(error); 
        return {
            status: false, 
            data: null, 
            error: error
        }
      } else {
        if (data > 0) {
            const newNbr = await supabase.from('events').update({nbr_ticket: data-1}).eq('id', event_id).select();
            if (newNbr.error) {
                console.log(newNbr.error); 
                return {
                    status: false, 
                    data: null, 
                    error: newNbr.error
                }
            } else {
                console.log(data)
                return {
                    status: true, 
                    data: newNbr.data, 
                    error: null
                }
            }
        }
        
      }
}

export async function remainingTicket(event_id) {
    const {data, error} = await supabase.from('events').select('nbr_ticket').eq("id", event_id); 
    if (error) {
        console.log(error); 
        return {
            status: false, 
            data: null, 
            error: error
        }
    } else {
        console.log(data)
        return {
            status: true, 
            data: data, 
            error: null
        }
    }
}