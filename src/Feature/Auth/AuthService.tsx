import { createContext, useState } from "react"

interface AuthData {
  token: string | null;
  role: string | null;
  id: string | null;
  login: (token: string, role: string, id: string) => void;
  logout: () => void;
}
export const AuthContext = createContext<AuthData>({
    token:null,
    role:null,
    id:null,
    login :()=>{},
    logout :()=>{}
})

const AuthService = ({children}:{children:React.ReactNode}) => {
    const [token,setToken] =useState<string | null>(sessionStorage.getItem("token"))
    const [role,setRole] = useState< string | null>(sessionStorage.getItem("role"))
    const [id,setId] = useState < string | null>(sessionStorage.getItem("id"))

    const login=(token:string,role:string,id:string)=>{
        setToken(token),
        setRole(role),
        setId(id)

        sessionStorage.setItem("token",token),
        sessionStorage.setItem("role",role),
        sessionStorage.setItem("id",id)
    }
    const logout=()=>{
        setToken(null),
        setRole(null),
        setId(null)

        sessionStorage.clear()
    }
  return (
    <div>
        <AuthContext.Provider value={{token,role,id,login,logout}}>
            {children}
        </AuthContext.Provider>
    </div>
  )
}

export default AuthService