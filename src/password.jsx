
import { useState } from "react";
import { BsEyeSlash } from "react-icons/bs";
import { BsEye } from "react-icons/bs";


function Password(){
    const [visible,setVisible] = useState(true)
    const [open, setOpen] =useState(true)
return(
    <div className="flex flex-col gap-20">
         
    <div className="flex flex-col">
    <span className="text-lg">Choose a Password</span>
        <input type={visible? "password": "text"} className="p-3.5 text-gray-300 w-100 rounded-sm border-2 mb-8" placeholder="choose password"/>
        {visible ?<BsEyeSlash className="flex ml-89 -mt-17" onClick={()=>setVisible(false)}/> :<BsEye className="flex ml-89 -mt-17" onClick={()=>setVisible(true)}/>
        }
       </div>
    <div className="mb-20 flex flex-col"> 
    <span className="text-lg">Confirm Password</span>
        <input type={open? "password": "text"} className="p-3.5 text-gray-300 w-100 mb-20 rounded-sm border-2 mb-8" placeholder="choose password"/>
        {open ?<BsEyeSlash className="flex ml-89 -mt-28" onClick={()=>setOpen(false)}/> :<BsEye className="flex ml-89 -mt-28" onClick={()=>setOpen(true)}/>
        }
       </div>
        </div>
)
}
export default Password;