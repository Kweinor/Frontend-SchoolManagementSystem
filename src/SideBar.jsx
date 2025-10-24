import styled from "styled-components";
import { RiHomeWifiLine, RiSettings3Line } from "react-icons/ri";
import { FaChalkboardTeacher } from "react-icons/fa";
import { PiStudentBold } from "react-icons/pi";
import { FaMoneyBills } from "react-icons/fa6";
import { PiExamBold } from "react-icons/pi";
import { RiArrowDropRightLine } from "react-icons/ri";
import { Link } from 'react-router-dom';
import { MdOutlineFeaturedPlayList } from "react-icons/md";


import SubMenu from "./SubMenu";



import Logo from "./Logo";
import MenuList from "./MenuList";
import { useState } from "react";
const StyledSideBar = styled.aside`
background-color: #152259;
color: #fff;
grid-row: 1/-1`;

function SideBar(){
    const [open, setOpen] = useState(false);
    const [activeItem, setActiveItem] = useState("");

    const toogleDropdown = () => setOpen(!open); 
   
  const handleClick = (item) => {
    setActiveItem(item);
  };
    return(
        <StyledSideBar>
            <Logo />
            <hr className="text-blue-300 h-4 "/>
            <nav className="flex  flex-col p-6.5 mt-5">
            <ul>
            <li > 
        <Link  onClick={() => handleClick('dashboard')} to="/dashboard" className={`text-white ${activeItem ==='dashboard' ? 'bg-sky-600 text-white' : "bg-transparent"} flex pl-12 pr-16 py-2.5  rounded-sm items-center gap-1.5 hover:bg-sky-400`}><RiHomeWifiLine/>Dashboard</Link>
      </li>                <li>
  <div onClick={toogleDropdown} className="cursor-pointer flex items-center gap-2">
    <span onClick={() => handleClick('teacher')}  className={`text-white flex pl-12 pr-20 py-2.5  ${activeItem==='teacher'? 'bg-sky-600 text-white' : "bg-transparent"} rounded-sm items-center gap-1.5 hover:bg-sky-400`} > <FaChalkboardTeacher/>Teachers <RiArrowDropRightLine className={`transition-transform ${open ? 'rotate-90' : ''}`} /></span>
    
  </div>

  {open && (
    <ul style={{ backgroundColor: '#121C4A' }} className="ml-4 mt-2 space-y-1 bg-midnight">
      <li > 
        <Link  onClick={() => handleClick('teachers')} to="/teacherlist" className={` text-white ${activeItem ==='teachers' ? 'bg-sky-600 text-white' : "bg-transparent"} flex pl-12 pr-16 py-2.5  rounded-sm items-center gap-1.5 hover:bg-sky-400`}>All Teachers</Link>
      </li>
      <li>
        <Link onClick={() => handleClick('teacherlist')}  to="/teachers" className={`text-white  ${activeItem ==='teacherlist' ?'bg-sky-600 text-white' : "bg-transparent"} text-white flex pl-12 pr-16 py-2.5  rounded-sm items-center gap-1.5 hover:bg-sky-400`}>Add Teacher </Link>
      </li>
      <li>
        <Link onClick={() => handleClick('teacherdetails')} to="/teacherdetails" className={` text-white flex pl-12 pr-12 py-2.5 ${activeItem ==='teacherdetails' ?'bg-sky-600 text-white' : "bg-transparent"} rounded-sm items-center gap-1.5 hover:bg-sky-400`}>Teacher Details</Link>
      </li>
    </ul>
  )}
</li>
<li > 
        <Link  onClick={() => handleClick('student')} to="/student" className={` text-white ${activeItem ==='student' ? 'bg-sky-600 text-white' : "bg-transparent"} flex pl-12 pr-16 py-2.5  rounded-sm items-center gap-1.5 hover:bg-sky-400`}><PiStudentBold/>Student/Class</Link>
      </li>
             
                <li><MenuList link="billing" icon={<FaMoneyBills/>} text="Billing"/></li>
                <li><MenuList link="settingsandprofile" icon={<RiSettings3Line/>} text="Settings and profile"/></li>
                <li><MenuList link="login" icon={<PiExamBold/>} text="Exams"/></li>
                <li > 
        <Link  onClick={() => handleClick('features')} to="/features" className={` text-white ${activeItem ==='features' ? 'bg-sky-600 text-white' : "bg-transparent"} flex pl-12 pr-8 py-2.5 rounded-sm mt-20 items-center gap-1.5 hover:bg-sky-400`}><MdOutlineFeaturedPlayList /><aside className="pr-5">Features</aside> <span className="ml-5.3 px-2 bg-sky-400 rounded-3xl">new</span></Link>
      </li>
         </ul>
         </nav>
        </StyledSideBar>
    )
}
export default SideBar;