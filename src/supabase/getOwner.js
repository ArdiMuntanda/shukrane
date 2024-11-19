import { supabase } from "./supabaseClient";

export default async function getOwner (id) {
    const {data, error} = await supabase.from('owner').select('*').eq('id',id); 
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