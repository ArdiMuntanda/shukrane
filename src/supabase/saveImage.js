import { supabase } from "./supabaseClient";
const uri = import.meta.env.VITE_SUPABASE_URL

export async function uploadImage (owner_id,file) {
    const format = file.type.split('/')[1];
    console.log(format)
    const path = "public/owner_"+owner_id+'.'+format; 
    console.log(path)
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
        data: uri+"/storage/v1/object/public/" +data.fullPath, 
        error: null
    }
  }
} 