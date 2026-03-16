import { useEffect, useState } from "react"
import { Deletelibrary, GetAllLibrary} from "../Services/LibraryServices"
import { useNavigate } from "react-router-dom";


export interface Fro{
   id:number;
   name: string,
    email: string,
    password: string,
    mobileNumber: number,
    role: string
}


const Dashboard = () => {
  const nav =useNavigate();
  const [api,setapi] = useState<Fro[]>([])
  useEffect(()=>{
    get()
  },[])
  const get= async()=>{
    try{
      const res =await GetAllLibrary()
      setapi(res)
    }
    catch(err)
    {
      console.log(err);
      
    }
  }
  const Delete= async(id:number)=>{
    try{
      await Deletelibrary(id)
       setapi(prev => prev.filter(user => user.id !== id))
    }
    catch(err)
    {
      console.log(err);
      
    }
  }
  return (
    <div>
      <div>
        <button className="btn btn-danger btn-sm" onClick={()=>nav('/register')}>
          Add User
        </button>
      </div>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Email</th>
            <th>MobileNumber</th>
            <th>Role</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {api.map((x,index)=>(
   <tr key={index}>
          <td>{x.id}</td>
          <td>{x.name}</td>
          <td>{x.email}</td>
          <td>{x.mobileNumber}</td>
          <td>{x.role}</td>
         <td>
          <button className="btn btn-primary btn-sm me-2" onClick={()=>nav(`/register/${x.id}`)}>Edit</button>
          <button className="btn btn-danger btn-sm" onClick={()=>Delete(x.id)}>Delete</button>
        </td>
        </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Dashboard