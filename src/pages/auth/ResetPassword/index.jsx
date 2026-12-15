import { Form, Formik, Field, ErrorMessage} from "formik";
import AuthCard from "../../../components/AuthCard";
import { Eye, EyeOff, Key, KeyRound, Lock, Mail, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useNavigate,useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { resetPasswordRequest } from "../../../components/AuthService";
import { resetPasswordSchema } from "./validation";
import { useEffect } from "react";

export default function ResetPassword() {
   const [showConfirmPassword, setShowConfirmPassword] = useState(false)
   const[showPassword,setShowPassword] = useState(false)
   const navigate = useNavigate();
   const location = useLocation();
   const email = location.state?.email || "";
    const otp = location.state?.otp || "";
   useEffect(()=>{
      toast.dismiss()
   },[])
  return (
   <AuthCard
   badgeIcon={KeyRound}
   badgeText="Security Verification"
   title="Reset Your Password"
   subtitle="Enter your 4-digit OTP code and choose a new secure password for your vault."
   showSocial={false}
   footerText="Remember your credentials?"
   footerLinkText="Sign In"
   footerLinkTo="/Login"
   footerArrow="none"
   >
    <Formik
    initialValues={{
      newPassword:"",
      newConfirmPassword:""
    }}
    validationSchema={resetPasswordSchema}
     onSubmit={async (values, { setSubmitting }) => {
   
      try{
    const payload = {
  email,
  otp,
  newPassword: values.newPassword,
  confirmNewPassword: values.newConfirmPassword,
};

  console.log("PAYLOAD SENT:", payload);
    const data = await resetPasswordRequest(payload);
    toast.success(data.message || "Password reset successfully.");
    navigate("/Login");
  } catch (error) {
    toast.error(error.message);
    console.log("RESET ERR:", error)
  } finally {
    setSubmitting(false);
  }
}}

   >


      <Form className="w-full flex flex-col gap-4">
        <div className="flex items-center justify-between bg-[#1A2539] border border-[#314158] rounded-xl px-4 py-3">
        <div className="flex items-center gap-3">
          <Mail className="text-[#38BDF8]" size={20}/>
          <span className="text-[#BFC5CE]">{email || "No email provided"}</span>
           </div>
          <div className="flex items-center gap-1">
          <ShieldCheck size={16} className="text-sm  text-[#4ADE80]"
         to="/Forget-password"/>
         <span className="text-sm text-[#4ADE80]">Verified Email</span>
        
        </div>
        </div>
         <div className="flex flex-col gap-2">
         <div className="flex items-center justify-between">
          <label className="text-white">NEW PASSWORD</label>
          </div>
            <div className="relative">
            <Lock
            size={20}
             className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6F7E95]"/>
          <Field 
          type={showPassword ? "text" : "password"}
          className=" bg-[#1A2539] h-12 py-0 pl-12 pr-12  border border-[#314158] text-[#6F7E95] font-bold  w-full rounded-2xl "name="newPassword" placeholder="At least 8 characters"/>
          
          <button
          type="button"
          onClick={()=> setShowPassword(!showPassword)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6F7E95] ">
            {showPassword ? <Eye size={20}/> : <EyeOff size={20}/>}
            </button>
            </div>
            </div>
            <ErrorMessage name="newPassword" component="p" className="text-red-400 text-sm" />
             <div className="flex flex-col gap-2">
             <label className="text-white">CONFIRM PASSWORD</label>
              <div className="relative">
            <Lock
            size={20}
             className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6F7E95]"/>
          <Field 
          type={showConfirmPassword  ? "text" : "password"}
          className=" bg-[#1A2539] h-12 py-0 pl-12 pr-12  border border-[#314158] text-[#6F7E95] font-bold  w-full rounded-2xl "name="newConfirmPassword" placeholder="Repeat your new password"/>
           
          
          <button
          type="button"
          onClick={()=> setShowConfirmPassword(!showConfirmPassword)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6F7E95] ">
            {showConfirmPassword ? <Eye size={20}/> : <EyeOff size={20}/>}
            </button> 
          </div>
          </div>
       <ErrorMessage name="newPassword" component="p" className="text-red-400 text-sm" />
              <button
              type="submit"
           className="flex items-center justify-center gap-4 bg-[#F1F5F9] text-[#0F172B] text-lg font-semibold w-full py-3 border border-[#FFFFFF] rounded-xl">
           <Key size={20}/>
            Reset Password
            
           </button>
      </Form>
    </Formik>
    
   </AuthCard>

  )
}
