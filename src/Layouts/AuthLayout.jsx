import { Outlet } from "react-router-dom";


export default function AuthLayout() {
  return (
    <div className="w-full min-h-screen mx-auto bg-[#020618] flex items-center justify-center px-4 py-8">
        <Outlet/>
    </div>
  )
}
