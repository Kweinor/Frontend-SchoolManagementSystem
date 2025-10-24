
import LogOutbutton from "../LogOutbutton";
import TeachersBlank from "./TeachersBlank";
import Modal from "../modal"
import { useState } from "react";
import { FiAlertCircle } from "react-icons/fi";
import AddModal from "../AddModal";
import AddTeacherForm from "../AddTeacherForm";
function Student(){
    const [open, setOpen] =useState(false)
    const [add, setAddd]= useState(false)
    return(
        <>
            <div className="pr-37 flex justify-end m-10">
            <LogOutbutton onClick={()=>setOpen(true)} />            </div>
        <div className="px-50 flex justify-between">
             <h1>Student</h1>
             <aside>
             <button className="text-blue-500 cursor-pointer">Export CSV</button>
             <button onClick={()=>setAddd(true)} className="cursor-pointer bg-blue-500 curser-pointer rounded-lg p-2">Add Teacher</button>
             </aside>
        </div>
        <aside className="mt-13 justify-center flex  gap-7">
            <select name="filter" id="filter" placeholder="Add Filter">
                <option value="">name</option>
                <option value="">email</option>
                <option value="">class</option>
            </select>
            <input type="text" placeholder="Search for a student by name or email" className="py-2.5 bg-gray-100 w-174 p-0.5"/>
        </aside>

      <TeachersBlank picture="no notification.png"/>
      <Modal open={open} onClose={()=>setOpen(false)}>
<div className="flexflex-col text-center mt-50 items-center w-100 h-60 place-content-center bg-white justify-center ">
<div><FiAlertCircle className="text-center ml-42 items-center w-14 h-16"/></div>
<p className="text-center">Are you sure yo want to logout</p>
<div className="mt-2">
<button className="px-3.5 py-2 bg-red-600 mr-10 rounded-lg">Yes, I'm sure</button>
<button className="px-3.5 py-2 bg-gray-200  rounded-lg">No, cancel</button>
</div>
</div>
      </Modal>
        <AddModal add={add} setAddd>
        <AddTeacherForm setAddd={setAddd}/>
              </AddModal>
        </>
    )
}
export default Student;
