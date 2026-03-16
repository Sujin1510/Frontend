import { Route, Routes } from "react-router-dom"
import Login from "../Feature/Pages/Login"
import Register from "../Feature/Pages/Register"
import Dashboard from "../Pages/Dashboard"


const Approuter = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/register/:id" element={<Register/>}/>
        <Route path="/dashborad" element={<Dashboard/>}/>
      </Routes>
    </div>
  )
}

export default Approuter