import { IoIosAddCircleOutline } from "react-icons/io";
import { FaTimes } from "react-icons/fa";
import { useForm } from "react-hook-form";
//import { useState } from "react";


function AddTeacherForm({ setAddd, onFormSubmit}){
  const { register, handleSubmit, reset, } = useForm();
  

    const onSubmit = (data) => {
      const file = data.image[0];
    const imageUrl = URL.createObjectURL(file); // Create local URL for preview
    const finalData = { ...data, imageUrl };
      onFormSubmit(finalData); // Send data up to the parent
      reset(); // (optional) reset form
    };
    return(
        <>
       <form onSubmit={handleSubmit(onSubmit)} action="#" className="w-260 bg-white ml-47 mt-15 h-180 pl-20 justify-center flex flex-col">
       <FaTimes onClick={()=>setAddd(false)} className="ml-220 w-5 h-5 cursor-pointer text-gray-400"/>

        <div className="flex pt-4 gap-65 justify-between">
            <h2 className="text-4xl">Add Teachers</h2>
            <section className="mr-20"> 
              
        <label className="text-gray-400" htmlFor="firstName">Designation</label>
        <br/>
        <input {...register("image")} type="file" accept="image/*" className="h-12 w-80 rounded-sm border-gray-300 border-2"/>
        </section>
        </div>
        <aside className=" flex flex-col">
        <div className="flex gap-4">
                    <h3>Manually</h3>
                    <h3>import CSV</h3>
                </div>
            <div className="mt-20">
        <label  className="text-gray-400" htmlFor="firstName">Full Name</label>
        <br/>
        <input {...register("fullName")} type="text" className="w-188 h-14 rounded-sm border-gray-300 border-2"/>
        </div>
        <div className="pt-8 ">
        <label className="text-gray-400" htmlFor="firstName">Email</label>
        <br/>
        <input {...register("email")} type="email" className="w-90 h-14 mr-8 border-gray-300 rounded-sm border-2"/>
        <select {...register("class")} className="w-55 h-14 mr-6 border-gray-300 text-gray-400 rounded-sm border-2">
  <option value="" disabled selected hidden>Class</option>
  <option value="Primary 1">Primary 1</option>
  <option value="Primary 2">Primary 2</option>
  <option value="Primary 3">Primary 3</option>
  <option value="Primary 4">Primary 4</option>
  <option value="Primary 5">Primary 5</option>
  <option value="Primary 6">Primary 6</option>
  <option value="JHS 1">JHS 1</option>
  <option value="JHS 2">JHS 2</option>
  <option value="JHS 3">JHS 3</option>
  <option value="SHS 1">SHS 1</option>
  <option value="SHS 2">SHS 2</option>
  <option value="SHS 3">SHS 3</option>
</select>
        <select {...register("gender")} className="w-55 h-14 border-gray-300 rounded-sm text-gray-400 border-2">
  <option  value="" disabled selected hidden>Gender</option>
  <option value="male">Male</option>
  <option value="female">Female</option>

</select>

        </div>
        <div className="flex gap-8 mt-8" >
            <div>
        <label className="text-gray-400" htmlFor="firstName ">Password</label>
        <br/>
        <input type="password"className="w-90 h-14 border-gray-300 rounded-sm  border-2"/>
        </div>
        <div >
        <label className="text-gray-400" htmlFor="firstName" >Phone Number</label>
        <br/>
        <input type="text" className="w-90 h-14 rounded-sm border-gray-300 border-2"/>
        </div>
        </div>
        </aside>
        <select {...register("subject")} className="w-90 flex text-gray-400 rounded-sm h-14 mt-8 border-gray-300 border-2">
  <option value="" disabled selected hidden>Subject</option>
  <option  value="" disabled selected hidden>Subject</option>
  <option value="English">English</option>
  <option value="Mathematics">Mathematics</option>
  <option value="Chemistry">Chemistry</option>
  <option value="Int Science">Int Science</option>
  <option value="Geography">Geography</option>
  <option value="Social Studies">Social Studies</option>
</select>
        <div className="flex gap-12 mt-8">
        <button type="submit" className="flex cursor-pointer"><IoIosAddCircleOutline className="w-7 h-5 text-gray-400 pt-1"/>Add another</button>
        <button type="submit" onClick={()=>setAddd(false)} className="bg-gray-200 p-2 -mt-2 cursor-pointer rounded-sm">Add Teacher</button>
        </div>
       </form>
   
      </>
    )
}
export default AddTeacherForm;