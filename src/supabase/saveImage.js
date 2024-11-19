import { supabase } from "./supabaseClient";

export default async function uploadImage (owner_id,file) {
    const format = file.type.split('/')[1];
    const path = "public/owner_"+owner_id+'.'+format; 
    const { data, error } = await supabase.storage
  .from('shukran_pictures')
  .upload(path, file); 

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
        data: import.meta.env.VITE_SUPABASE_URL+"/storage/v1/object/" +path, 
        error: null
    }
  }
} 