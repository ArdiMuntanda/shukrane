import { supabase } from "./supabaseClient";

export async function createOwner (firstName, lastName, photo, tel) {
    
    const { data, error } = await supabase
    .from('owners')
    .insert([
    { firstname: firstName, lastname: lastName, photo: photo, tel: tel },
    ])
    .select()
        
    if (error) {
        console.log(error); 
        return {
            status: false, 
            data: null, 
            error: error
        }
      } else {
        console.log(data[0])
        return {
            status: true, 
            data: data[0], 
            error: null
        }
      }
}