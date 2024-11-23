import { supabase } from "./supabaseClient";

export default async function getOwner (id) {
    const {data, error} = await supabase.from('owners').select('*').eq('id',id); 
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
            data: data[0], 
            error: null
        }
      }
}