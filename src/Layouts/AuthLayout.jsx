import { Navigate, Outlet, useLocation } from "react-router-dom";


export default function AuthLayout() {
  const{pathname}=useLocation()
  const token =localStorage.getItem("token")
  const guestPages=["/","/login","/register","/verifyotp","/forget-password","/resetpassword"]
  const isGuestPages =guestPages.includes(pathname.toLowerCase())
  if(token&&isGuestPages)return<Navigate to="/Home"replace/>
  if(!token&&!isGuestPages)return<Navigate to="/Login"replace/>
  return (
    <div className="w-full min-h-screen mx-auto bg-[#020618] flex items-center justify-center px-4 py-8">
        <Outlet/>
    </div>
  )
}
