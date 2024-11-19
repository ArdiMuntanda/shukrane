import { supabase } from "./supabaseClient"


export default async function getTicketFromCode(code) {
    const ticketNbr = code.substring(0, 13);
    const ticketRank = code.substring(13);

    const {data, error} = supabase.from('tickets').select('*').eq("number", ticketNbr); 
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
            data: {
                ticket: data, 
                rank: ticketRank
            }, 
            error: null
        }
      }
}