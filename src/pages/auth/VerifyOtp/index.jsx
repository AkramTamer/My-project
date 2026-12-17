import { ArrowRight, CircleCheck, Mail, ShieldCheck } from "lucide-react";
import AuthCard from "../../../components/AuthCard";
import {Link,useLocation, useNavigate } from "react-router-dom"
import { useState,useRef, useEffect } from "react";
import{verifyOtpCode} from "../../../components/AuthService"
import toast from "react-hot-toast";
import{resendOtpCode} from"../../../components/AuthService"

export default function OTP() {
  const[otp,setOTP]=useState(Array(4).fill(""))
  const navigate =useNavigate()
  const[secondsLeft,setSecondsLeft]=useState(36)
  const [isResending, setIsResending] = useState(false);
    useEffect(() => {
  if (secondsLeft <= 0) return;

  const timer = setInterval(() => {
    setSecondsLeft((prev) => prev - 1);
  }, 1000);
  return () => clearInterval(timer);
}, [secondsLeft]);
  function formatTime(totalSeconds) {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}
  async function handleResend() {
  if (secondsLeft > 0 ||isResending) return;
    if (!email) {
    toast.error("Email is missing. Please request a code again.");
    return;
  }

    try {
    setIsResending(true);
    const res = await resendOtpCode({email}); 
    toast.success(res?.message || "A new OTP code has been sent.");
    setSecondsLeft(36);
  } catch (error) {
    toast.error(
      error?.response?.data?.message || "Failed to resend OTP. Try again."
    );
  } finally {
    setIsResending(false);
  }
}

    
  const inputsRef=useRef([])
  const location=useLocation()
  const email = location.state?.email || "";
 async function handleVerify(){
     const code = otp.join("");
     
       if (code.length < 4) {
    toast.error("Please enter the 4-digit code");
    return;
  }
  try{
    const data = await verifyOtpCode({ email, otp: code });
    toast.success(data.message || "OTP verified successfully");
    const type = location.state?.type;

    if(type=="register"){
      navigate("/Login")
    }else{
    navigate("/ResetPassword", { state: { email, otp: code } });
    }
  }
  catch(error){
    toast.error( error?.response?.data?.message || error.message || "Invalid verification code");
   
  }
} 


  
  

  return (
    <AuthCard
    badgeIcon={ShieldCheck}
    badgeText="Identity Verification"
    title="Enter verification code "
    subtitle="We sent a 4-digit confirmation code to your email. Enter it below to verify your identity."
    showSocial={false}
    footerLinkText="Back to Request Code"
    footerArrow="Left"
    footerLinkTo="/Forget-password"
    >
    
      
      <div>
      <div className="flex items-center justify-between bg-[#1A2539] border border-[#314158] rounded-xl px-4 py-3">
        <div className="flex items-center gap-3">
          <Mail className="text-[#38BDF8]" sizs={20}/>
          <span className="text-[#BFC5CE]">{email || "No email provided"}</span>
         </div>
        
        <Link className="text-sm text-[#38BDF8]"
         to="/Forget-password">
         Change
        </Link>
         </div>
         </div>
         <div className="mt-2 mb-4 text-center">
          <h3 className="text-sm font-semibold text-[#BFC5CE]">4-DIGIT SECURITY CODE</h3>
         </div>
         <div className="flex justify-center gap-3 mb-4" dir="ltr">
          {[0,1,2,3].map((index) =>(
            <input
            ref={(el)=>(inputsRef.current[index]=el)}
            onChange={(e)=>{
            const newOtp =[...otp];
            newOtp[index]=e.target.value
            setOTP(newOtp)
            if(e.target.value&&index<3){
              inputsRef.current[index+1].focus()
            }
            }}
            onKeyDown={(e)=>{
                  if(e.key=="Backspace"&&!otp[index]&&index>0){
              inputsRef.current[index-1].focus()
            }
            }}
            value={otp[index]}
            key={index} type="text" maxLength={1} 
            className="w-15 h-20 rounded-xl border border-[#26374B] bg-[#111F30] text-center text-2xl font-bold text-[#FFFFFF] outline-none"
            />
          ))}
         </div>
         <div className="flex justify-center items-center gap-2 mt-2 p-3 text-sm border border-[#26374B] rounded-xl bg-[#111F30] ">
          <span className="text-[#BFC5CE]">Didn't get a code?</span>
          {secondsLeft>0 ?(
            <>
          <span className="text-[#BFC5CE] ">Resend in </span>
          <span className="text-[#FFFFFF] font-medium">{formatTime(secondsLeft)}</span>
          </>
          ):(
               <button
      type="button"
      onClick={handleResend}
      disabled={isResending}
      className="text-[#38BDF8] font-medium hover:underline cursor-pointer"
    >
       {isResending ? "Sending..." : "Resend code"}
    </button>
          )}
         </div>
             <button
          
              type="button"
                 onClick={handleVerify}
           className="flex items-center justify-center gap-4 bg-[#F1F5F9] text-[#0F172B] text-lg font-semibold w-full py-3 border border-[#FFFFFF] rounded-xl">
           <CircleCheck size={20}/>
            Verify & Continue
            <ArrowRight size={20}/>
           </button> 
         
              
    </AuthCard>
  )
}
