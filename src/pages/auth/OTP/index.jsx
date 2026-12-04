import { ArrowRight, CircleCheck, Mail, ShieldCheck } from "lucide-react";
import AuthCard from "../../../components/AuthCard";
import {Link, useNavigate } from "react-router-dom"
import { useState } from "react";

export default function OTP() {
  const navigate =useNavigate()

  return (
    <AuthCard
    badgeIcon={ShieldCheck}
    badgeText="Identity Verification"
    title="Enter verification code "
    subtitle="We sent a 6-digit confirmation code to your email. Enter it below to verify your identity."
    showSocial={false}
    footerLinkText="Back to Request Code"
    footerArrow="Left"
    footerLinkTo="/Forget-password"
    >
    
      
      <div>
      <div className="flex items-center justify-between bg-[#1A2539] border border-[#314158] rounded-xl px-4 py-3">
        <div className="flex items-center gap-3">
          <Mail className="text-[#38BDF8]" sizs={20}/>
          <span className="text-[#BFC5CE]">alex@example.com</span>
         </div>
        
        <Link className="text-sm text-[#38BDF8]"
         to="/Forget-password">
         Change
        </Link>
         </div>
         </div>
         <div className="mt-2 mb-4 text-center">
          <h3 className="text-sm font-semibold text-[#BFC5CE]">6-DIGIT SECURITY CODE</h3>
         </div>
         <div className="flex justify-center gap-3 mb-4" dir="ltr">
          {[0,1,2,3,4,5].map((index) =>(
            <input
            key={index} type="text" maxLength={1} 
            className="w-15 h-20 rounded-xl border border-[#26374B] bg-[#111F30] text-center text-2xl font-bold text-[#FFFFFF] outline-none"
            />
          ))}
         </div>
         <div className="flex justify-center items-center gap-2 mt-2 p-3 text-sm border border-[#26374B] rounded-xl bg-[#111F30] ">
          <span className="text-[#BFC5CE]">Didn't get a code?</span>
          <span className="text-[#BFC5CE] ">Resend in </span>
          <span className="text-[#FFFFFF] font-medium">00:36 </span>
         </div>
             <button
              type="submit"
           className="flex items-center justify-center gap-4 bg-[#F1F5F9] text-[#0F172B] text-lg font-semibold w-full py-3 border border-[#FFFFFF] rounded-xl">
           <CircleCheck size={20}/>
            Verify & Continue
            <ArrowRight size={20}/>
           </button> 
         
              
    </AuthCard>
  )
}
