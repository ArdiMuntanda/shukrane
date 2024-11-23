import { supabase } from "./supabaseClient"


export default async function getTicketFromCode(code) {
    
    const ticketNbr = code.toString().substring(0, 13);
    const ticketRank = code.toString().substring(13);

    const {data, error} = await supabase.from('tickets').select('*').eq("number", ticketNbr); 
    if (error) {
        console.log(error); 
        return {
            status: false, 
            data: null, 
            error: error
        }
      } else {
        
        return {
            status: true, 
            data: {
                ticket: data[0], 
                rank: ticketRank
            }, 
            error: null
        }
      }
}