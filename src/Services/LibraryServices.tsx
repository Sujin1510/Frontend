import type { Fr } from "../Feature/Pages/Register";
import api from "./api.service"

interface Frm{
email:string;
password:string;
}
export const Postlibrary=async(values:Frm)=>{
    try{
      const res= await api.post('/Auth',values)
       return res.data
    }
    catch(err)
    {
        console.log("Error :", err);
    }
}

export const Registerlibrary = async(Values:Fr)=>{
    try{
        const res =await api.post('/User',Values)
        return res.data
    }
    catch(err)
    {
        console.log("Error :",err);
        
    }
}

export const GetAllLibrary =async()=>{
   try{
    const res =await api.get('/User')
    return res.data
   }
   catch(err)
   {
    console.log(err);
    
   }
}

export const Deletelibrary = async(id:number)=>{
    try{
        await api.delete(`User?id=${id}`)
    }
    catch (err)
    {
        console.log(err);
        
    }
}

export const UpdateLibrary = async(id:number,values:Fr)=>{
    try{
        await api.put(`/User?id=${id}`,values)
    }
    catch(err)
    {
        console.log(err);
        
    }
}

export const GetbyId=async(id:number)=>{
    try{
       const res = await api.get(`/User/${id}`)
       return res.data
    }
    catch(err)
    {
        console.log(err);
        
    }
}