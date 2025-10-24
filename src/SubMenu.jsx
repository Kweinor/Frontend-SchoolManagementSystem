import MenuList from "./MenuList";
import { RiArrowDropRightLine } from "react-icons/ri";


function SubMenu(){
    return(
        <div className="pl-6">
       <ul>
        <li><MenuList text="All teachers" link="teacherslist" icon={<RiArrowDropRightLine />
}/></li>
        <li><MenuList text="Add teacher" link="teachers" icon={<RiArrowDropRightLine />
}/></li>
        <li><MenuList text="Teachers Details" link="teachers" icon={<RiArrowDropRightLine />
}/></li>
       </ul>
       </div>
    )
}
export default SubMenu;