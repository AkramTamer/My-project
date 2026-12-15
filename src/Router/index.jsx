import {BrowserRouter, Route, Routes, Navigate} from "react-router-dom";
import AuthLayout from "../Layouts/AuthLayout";
import Login from "../pages/auth/Login";
import Home from "../pages/auth/Home"
import Register from "../pages/auth/Register";
import ForgetPassword from "../pages/auth/ForgetPassword";
import ResetPassword from "../pages/auth/ResetPassword";
import VerifyOtp from "../pages/auth/VerifyOtp"

export default function Router() {
  return (
    <>
    <BrowserRouter>
     <Routes>
      <Route element={<AuthLayout/>}>
      <Route index element={<Navigate to="/Register"replace/>}/>
      <Route path="/Register"  element={<Register/>}/>
      <Route path="/Login"  element={<Login/>}/>
      <Route path="/Forget-password"  element={<ForgetPassword/>}/>
      <Route path="/ResetPassword"  element={<ResetPassword/>}/>
      <Route path="/Home" element={<Home/>}/>
      <Route path="/verifyOtp"  element={<VerifyOtp/>}/>
      </Route>
     </Routes>
  
    
    </BrowserRouter>
    </>
  )
}


