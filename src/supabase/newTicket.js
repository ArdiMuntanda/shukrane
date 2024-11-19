import PropTypes, { bool } from "prop-types";
import { supabase } from "./supabaseClient";
import generateTicketNbr from "../utils/generateTicketNbr";

export default async function newTicket(event_id, bus, state, owner, ticketRank) {
    // create the ticket 
    const ticketNbr = generateTicketNbr(); 
    const qrCode = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&format=svg&data=ardi"+ticketNbr+ticketRank; 

    const { data, error } = await supabase
  .from('tickets')
  .insert([{ number: ticketNbr, qr: qrCode, event_id: event_id, bus: bus, status: state, owner_id: owner }])
  .select();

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