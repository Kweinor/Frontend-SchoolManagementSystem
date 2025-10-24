import LogOutbutton from "../LogOutbutton";
import TeachersBlank from "./TeachersBlank";
import { BsSearch } from "react-icons/bs";
import AddTeacherForm from "../AddTeacherForm";
import { useState } from "react";
import ModalAert from "../ModalAlert";
import Modal from "../modal";
import { FiAlertCircle } from "react-icons/fi";
import AddModal from "../AddModal";
import ListOfTeacher from "../ListOfTeachers";
import SupportButton from "./SupportButton";
import { useNavigate } from "react-router-dom";

 



function Teachers(){
    const [open, setOpen]= useState(false)
    const [add, setAddd]= useState(false)
    const [formData, setFormData] = useState([]);

const navigate = useNavigate();

    const handleFormSubmit = (data) => {
        setFormData(prevEntries => [...prevEntries, data]);
      };

    return(
        <div div className="max-h-screen  -m-6 ">
            <div className="pr-37 flex justify-end m-10">
                <LogOutbutton onClick={()=>setOpen(true)} />
            </div>
        <div className="px-50 flex justify-between">
             <h1>Teachers</h1>
             <aside className="flex justify-around gap-9">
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
            <input type="text" placeholder={`${<BsSearch />}Search for a student by name or email`} className="py-2.5 bg-gray-100 w-174 p-0.5"/>
        </aside>
        {formData.length === 0 ? (
          <section className="ml-42 mt-10 flex justify-center items-center h-100 w-208 gap-14 bg-gray-100">
          <div className="flex justify-center -mt-5 ml-20 items-center flex-col">
              <h4 className="flex mt-40 text-4xl">No Teachers at this time</h4>
          <span>Teachers will appear here after they enroll in your school.  </span>
          </div>
          <aside className='mt-70'>
              <SupportButton />
          </aside>
                  </section>
      ) : (
        <ListOfTeacher data={formData} />
      )}
      <Modal open={open} >
<div className="flexflex-col text-center mt-50 items-center w-100 h-60 place-content-center bg-white justify-center ">
<div><FiAlertCircle className="text-center ml-42 items-center w-14 h-16"/></div>
<p className="text-center">Are you sure yo want to logout</p>
<div className="mt-2">
<button   onClick={() => navigate("/login")} className="px-3.5 py-2 bg-red-600 cursor-pointer mr-10 rounded-lg">Yes, I'm sure</button>
<button onClick={()=>setOpen(false)} className="px-3.5 py-2 bg-gray-200 cursor-pointer rounded-lg">No, cancel</button>
</div>
</div>
      </Modal>
      <AddModal add={add} setAddd>
<AddTeacherForm setAddd={setAddd} onFormSubmit={handleFormSubmit} setFormData={setFormData} />
      </AddModal>
        </div>
    )
}
export default Teachers;