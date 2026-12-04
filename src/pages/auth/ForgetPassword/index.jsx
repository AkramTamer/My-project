import { ArrowRight, KeyRound, Send } from "lucide-react";
import AuthCard from "../../../components/AuthCard";
import{Formik,Form,Field} from "formik"
import { Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";


export default function ForgetPassword() {
  const navigate =useNavigate()
  return (
    <AuthCard
      badgeIcon={KeyRound}
      badgeText="Password Recovery"
      title="Reset your password"
      subtitle="Forgot your password? Enter your email address and we will send you a 6-digit verification code to reset it."
      showSocial={false}
      footerLinkText="Back to Sign In"
      footerArrow="Left"
      footerLinkTo="/Login"
    >
      <Formik
       initialValues={{
        email:"",
        }}
           onSubmit={(values)=>{
            console.log(values)
            navigate("/OTP")
          }}>
               <Form className="w-full flex flex-col gap-5">
          <div className="flex flex-col gap-2">
          <label className="text-white">REGISTERED EMAIL</label>
          <div className="relative">
          <Mail
           size={20}
           className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6F7E95]"/>
          <Field className="bg-[#1A2539]  h-12 py-0 pl-12 pr-12  border border-[#314158] text-[#6F7E95] w-full rounded-2xl " type="email" name="email" placeholder="you@example.com"/>
          </div>
          </div>
              <button
              type="submit"
           className="flex items-center justify-center gap-4 bg-[#F1F5F9] text-[#0F172B] text-lg font-semibold w-full py-3 border border-[#FFFFFF] rounded-2xl">
           <Send size={20}/>
            Send Verification Code
            <ArrowRight size={20}/>
           </button> 

            </Form>
      </Formik>
      </AuthCard>
  )
}
