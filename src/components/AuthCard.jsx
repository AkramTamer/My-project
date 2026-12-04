
import { FaArrowLeft, FaArrowRight, FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router-dom";


export default function AuthCard({
badgeIcon:BadgeIcon,
badgeText,
title,
subtitle,
dividerText= "OR CONTINUE WITH", showSocial=true,
footerText,
footerLinkText,
footerLinkTo, footerArrow="Right",
children,


}) {
  return (
    
    <div className=" w-full flex flex-col items-center  gap-5">
    <div className="flex items-center gap-2 text-[#38BDF8] text-sm font-bold">
      <span className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#132560] rounded-full">
            {BadgeIcon&& <BadgeIcon size={16}/>}
            {badgeText}
            </span>
    </div>
        
         <h1 className="text-white text-3xl font-bold">{title}</h1>
      <p className="text-[#6F7E95] font-bold max-w-md text-center">{subtitle}</p>
       <div className="bg-[#0E162A] p-6 sm:p-8 w-full max-w-lg border border-[#1A2539] rounded-3xl flex flex-col gap-6">
        {children}
         {showSocial &&( <>
         
        <div className="flex items-center gap-3">
        <div className="flex-1 border-t border-[#526171] w-full "/>
        <p className="text-[#6F7E95] text-center">{dividerText}</p>
        <div className="flex-1 border-t border-[#526171] w-full"/>
            </div>
              <div className="grid grid-cols-2 gap-3 mb-6">
           <button type="button" className="flex items-center justify-center gap-5 py-3 px-8 bg-[#1D293DCC]  text-[#FFFFFF] border border-[#1D293DCC] rounded-2xl">
            <FcGoogle size={20}/>
            Google
           </button>
           <button type="button" className="flex items-center justify-center gap-5  py-3 px-8 bg-[#1D293DCC] text-[#FFFFFF] gap-2 border border-[#1D293DCC] rounded-2xl">
            <FaGithub size={20}/>
            GitHub
           </button>
           </div>
           </>
         )}
          <div className=" w-full flex items-center justify-center gap-1 text-sm text-[#6F7E95] mt-2">
           {footerText && <p className="whitespace-nowrap">
            {footerText}</p>}
           <Link to={footerLinkTo} className="inline-flex items-center gap-2 text-[#FFFFFF] hover:underline whitespace-nowrap">
           {footerArrow =="Left" && <FaArrowLeft size={14} className="text-[#6F7E95]"/>}
           {footerLinkText}
           {footerArrow == "Right" && <FaArrowRight size={14}/>}
           </Link>
           </div>
           </div>
          </div>
          
 
  );
}



          
         
  
