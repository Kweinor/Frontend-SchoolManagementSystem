import { useState } from "react";
import { PiHeadsetFill } from "react-icons/pi";
import { RiArrowDropDownLine } from "react-icons/ri";
import { RiArrowDropUpLine } from "react-icons/ri";
import Support from "../Support";



function SupportButton(){
    const [dropdown, setDropdown] =useState(false);
    return(
    <div>
       <button className="bg-blue-950 w-40 h-12 pt-3 pb-2  rounded-full flex pl-5 text-white" onClick={()=>setDropdown((open)=> !open)}><PiHeadsetFill className="w-6 h-5 text-white" />
support us {dropdown ?<RiArrowDropUpLine className="w-9 h-10 text-white pb-3"/> : <RiArrowDropDownLine className="w-9 h-10 text-white pb-3"/>}
</button>
{dropdown && <Support/>}
</div>
    )
}
export default SupportButton;