import AuthCard from "../../../components/AuthCard"
import { Field, Form, Formik } from "formik"
import { User,Mail, Lock, UserPlus , Sparkles,EyeOff,Eye} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Register() {
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const[showPassword,setShowPassword] = useState(false)
  const navigate = useNavigate()
  const initialValues={
    fullName:"",
    email:"",
    password:"",
    confirmPassword:"",
    agree:false,

  }
    const onSubmit=(values)=>{
      console.log(values)
      .navigate("/Login")
        
          };
  return (
  
      <AuthCard
        badgeIcon={Sparkles}
         badgeText="Free Vault Account"
         title="Create your Account"
         subtitle="Join LinkVault to store,tag,and Organize all your essential bookmarks in one secure vault."
         dividerText="OR SIGN UP WITH"
         footerText="Already have an account?"
         footerLinkText="Sgin In"
         footerLinkTo="/Login"
         >
          <Formik
            initialValues={initialValues}
            onSubmit={onSubmit}
            >
            
            
          <Form className="w-full flex flex-col gap-5">
          <div className="flex flex-col gap-2">
          <label className="text-white">Full Name</label>
          <div className="relative">
          <User
           size={20}
           className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6F7E95]"/>
          <Field className="bg-[#1A2539]  h-12 py-0 pl-12 pr-12  border border-[#314158] text-[#6F7E95] w-full rounded-2xl " type="Text" name="fullName" placeholder="Sarah Connor"/>
          </div>
          </div>
            
          <div className="flex flex-col gap-2">
          <label className="text-white">EMAIL ADDRESS</label>
          <div className="relative">
          <Mail
           size={20}
           className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6F7E95]"/>
          <Field className="bg-[#1A2539]  h-12 py-0 pl-12 pr-12  border border-[#314158] text-[#6F7E95] w-full rounded-2xl " type="email" name="email" placeholder="you@example.com"/>
          </div>
          </div>
             <div className="flex flex-col gap-2">
         <div className="flex items-center justify-between">
          <label className="text-white">PASSWORD</label>
          </div>
            <div className="relative">
            <Lock
            size={20}
             className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6F7E95]"/>
          <Field 
          type={showPassword ? "text" : "password"}
          className=" bg-[#1A2539] h-12 py-0 pl-12 pr-12  border border-[#314158] text-[#6F7E95] font-bold  w-full rounded-2xl "name="password" placeholder="......."/>
          
          <button
          type="button"
          onClick={()=> setShowPassword(!showPassword)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6F7E95] ">
            {showPassword ? <Eye size={20}/> : <EyeOff size={20}/>}
            </button>
            </div>
            </div>
            
         
       
             <div className="flex flex-col gap-2">
             <label className="text-white">CONFIRM PASSWORD</label>
              <div className="relative">
            <Lock
            size={20}
             className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6F7E95]"/>
          <Field 
          type={showConfirmPassword  ? "text" : "password"}
          className=" bg-[#1A2539] h-12 py-0 pl-12 pr-12  border border-[#314158] text-[#6F7E95] font-bold  w-full rounded-2xl "name="confirmPassword" placeholder="......."/>
          
          <button
          type="button"
          onClick={()=> setShowConfirmPassword(!showConfirmPassword)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6F7E95] ">
            {showConfirmPassword ? <Eye size={20}/> : <EyeOff size={20}/>}
            </button> 
          </div>
          </div>
          
        
            <label className="flex items-center gap-2 text-[#FFFFFF]  px-1">
              <Field type="checkbox" name="agree"/>
              I agree to LinkVault's
              
              <Link to="/terms"className="underline ">Terms of Service
              </Link>
              <Link to="/privacy" className="underline">Privacy Policy
              </Link>
               </label>
              
            <button type="submit"
           className="flex items-center justify-center gap-4 bg-[#F1F5F9] text-[#0F172B] text-lg font-semibold w-full py-3 mb-4 border border-[#FFFFFF] rounded-2xl" type="submit">
           <UserPlus size={20}/>
            Create Account
           </button>
          </Form>
          
          </Formik>
      </AuthCard>
    
  );
}

