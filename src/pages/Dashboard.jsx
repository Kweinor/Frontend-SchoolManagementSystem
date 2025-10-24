import Header from "../Header";
import AddDashboard from "./AddDashboard";
import SupportButton from "./SupportButton"
import { SiGoogleclassroom } from "react-icons/si";
import { PiStudentBold } from "react-icons/pi";
import { FaChalkboardTeacher } from "react-icons/fa";
import { useState } from "react";
import Modal from "../modal";
import { FiAlertCircle } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { FaTimes } from "react-icons/fa";


function Dashboard(){
   const [open, setOpen]= useState(false)

   const navigate = useNavigate();


    return(
        <>
        <div>
            <Header onClick={()=>setOpen(true)} btn={ "Log out"}/>
        <h1 className="text-3xl mt-29 font-bold flex ml-40">Welcome to your dashboard, Udemy school</h1>
        <h3 className="ml-60 flex p-4">Uyo/school/@teachable.com</h3>
        </div>
        <main className="mt-16 flex flex-col gap-8">
       <AddDashboard 
       icon={<FaChalkboardTeacher className="w-12 h-10 p-2 bg-blue-200 text-blue-900 rounded-lg "/>}
       head="Add other admins " 
       text="Create rich course content and coaching products for your students.
            When you give them a pricing plan, they’ll appear on your site!"/>
       <AddDashboard 
     icon={<SiGoogleclassroom className="w-12 h-10 p-2 text-blue-900 bg-blue-200  rounded-lg "/>
    }
         head="Add classes " 
       text="Create rich course content and coaching products for your students.
                           When you give them a pricing plan, they’ll appear on your site!"/>
       <AddDashboard 
       icon={<PiStudentBold className="w-12 h-10 p-2 bg-blue-200 text-blue-900 rounded-lg "/>}
         head="Add students " 
       text="Create rich course content and coaching products for your students.
                           When you give them a pricing plan, they’ll appear on your site!"/>

    </main>
    <div className="flex -mt-15 justify-end pr-30">
    <SupportButton  />
    </div>
    <Modal open={open} >
  
<div className="flex flex-col text-center mt-50  items-center w-100 h-60 place-content-center bg-white justify-center ">
<FaTimes onClick={()=>setOpen(false)} className="ml-85 -mt-5 w-5 h-5 cursor-pointer text-gray-400"/>
<div><FiAlertCircle className="text-center  items-center w-14 h-16"/></div>
<p className="text-center">Are you sure yo want to logout</p>
<div className="mt-2">
<button   onClick={() => navigate("/login")} className="px-3.5 py-2 bg-red-600 cursor-pointer mr-10 rounded-lg">Yes, I'm sure</button>
<button onClick={()=>setOpen(false)} className="px-3.5 py-2 bg-gray-200 cursor-pointer rounded-lg">No, cancel</button>
</div>
</div>
      </Modal>
 
    </>
       
    )
}
export default Dashboard;