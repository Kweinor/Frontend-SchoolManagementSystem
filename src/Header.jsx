
import LogInbutton from "./LogInbutton";
import { LuBell } from "react-icons/lu";
import { BiSolidCircle } from "react-icons/bi";




function Header({btn,onClick}){
    return(
        <>
        <div className="flex  max-w-dvw h-20 justify-between px-40 bg-gray-100">
        <span className="pt-6">
            Learn  how to launch faster 
            <br/>watch our webinar for tips from our experts and get a limited time offer.</span>
            <aside className="flex gap-0.5">
            <LuBell className="pt-6 w-23 h-12" /><BiSolidCircle className="w-3.5 h-3.5 flex  absolute mt-4.5 right-62.5 text-blue-500"/>

            <button onClick={onClick} className="pb-2 cursor-pointer" >{btn}</button>
            </aside>
</div>


</>
    )
}
export default Header;