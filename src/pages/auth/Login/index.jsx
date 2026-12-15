import { Field, Form, Formik } from "formik";
import { Lock,Eye, EyeOff, LogInIcon , Mail, ShieldCheck} from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthCard from "../../../components/AuthCard";
import toast from "react-hot-toast";
import { loginUser } from "../../../components/AuthService";
import { loginSchema } from "./validation";
 import { ErrorMessage } from "formik";


export default function Login() {
  const[showPassword,setShowPassword] = useState(false)
    const navigate = useNavigate()
    async function handleLogin(values) {
      // console.log("LOGIN SUBMIT:", values)
      try{
    const data = await loginUser({
      
    email: values.email,
    password: values.password,
   
   });
      console.log("LOGIN DATA:", data);
   localStorage.setItem("accessToken", data.accessToken);
       toast.success(data.message || "Login successfully");
    navigate("/Home");
  } catch (error) {
    toast.error(error.message);
       console.log("LOGIN ERROR:", error);
  }


      
    }
  return (
   

          <AuthCard
          badgeIcon={ShieldCheck}
         badgeText="Secure Sign In"
         title="Welcome back"
         subtitle="Sign in to your LinkVault account to access your saved links and collections."
         dividerText="OR CONTINUE WITH"
         footerText="Don't have an account?"
         footerLinkText="Create one now"
         footerLinkTo="/register">
           
      <Formik
       initialValues={{
        email:"",
        password:"",
        remember:false
        }}
        validationSchema={loginSchema}
          onSubmit={handleLogin}
          
  >
  
        <Form className="w-full flex flex-col gap-5">
          <div className="flex flex-col gap-2">
          <label className="text-white">EMAIL ADDRESS</label>
          <div className="relative">
          <Mail
           size={20}
           className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6F7E95]"/>
          <Field className="bg-[#1A2539]  h-12 py-0 pl-12 pr-12  border border-[#314158] text-[#6F7E95] w-full rounded-2xl " type="email" name="email" placeholder="you@example.com"/>

          </div>
          </div>
          <ErrorMessage
          name="email"
          component="p"
          className="text-red-400 text-sm"
         />
          <div className="flex flex-col gap-2">
         <div className="flex items-center justify-between">
          <label className="text-white">PASSWORD</label>

          <Link to={"/Forget-password"}
          className="text-sm text-[#38BDF8] self-end ">
          Forget password?
          </Link>
          </div>
          <div className="relative">
            <Lock
            size={20}
             className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6F7E95]"/>

          <Field 
          type={showPassword ? "text" : "password"}
          className=" bg-[#1A2539] h-12 py-0 pl-12 pr-12  border border-[#314158] text-[#6F7E95] font-bold  w-full rounded-2xl "name="password"  placeholder="......."/>
     
          <button
          type="button"
          onClick={()=> setShowPassword(!showPassword)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6F7E95] ">
            {showPassword ? <Eye size={20}/> : <EyeOff size={20}/>}
            </button>
            </div>
            </div>
               <ErrorMessage
         name="password"
        component="p"
        className="text-red-400 text-sm"
          />
               
            <label className="flex items-center gap-2 text-[#FFFFFF]  px-1">
              <Field type="checkbox" name="remember"/>
              Remember me on this device
              </label>
            <button
            type="submit"
           className="flex items-center justify-center gap-4 bg-[#F1F5F9] text-[#0F172B] text-lg font-semibold w-full py-3 border border-[#FFFFFF] rounded-2xl" >
           <LogInIcon size={20}/>
            Sign In
           </button> 
           {/* <button type="submit" className="text-green-600 font-bold">toast("Toast works")</button> */}
        </Form>
      </Formik>
       </AuthCard>
  

   
    
  )
}
