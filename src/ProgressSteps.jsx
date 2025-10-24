import { useEffect,useState, useRef } from "react";
import { FaDotCircle } from "react-icons/fa";
import { TiTick } from "react-icons/ti";

function ProgressSteps({steps, currStep}){
   const discription=["Your details", "Choose a password", "invite your team"]
   // const text=["name and email", "Choose a secured password", "Start collaborating", "For account verification"]
 //  const [currStep, setCurrStep] = useState(1)
 const stepRef= useRef;

 const [newStep, setNewStep] =useState([])
function updateStep(stepNumber, steps){
 const newSteps =[...steps]
 let count= 0;
 while(count < newStep.length){
   if(count === stepNumber){
      newSteps[count]={
         ...newSteps[count],
         Highlighted: true,
         selected: true,
         completed: false
      }
      count++;
   }
   else if(count < stepNumber){
      newSteps[count]={
         ...newSteps[count],
         Highlighted: false,
         selected: true,
         completed: true
   }
   count++
 }
 else{
   newSteps[count]={
      ...newSteps[count],
      Highlighted: false,
      selected: false,
      completed: false
   }
   count++;
}
 }
 return newSteps;
}
 useEffect(()=>{
     const SetStep =steps.map((step,index)=>Object.assign({},{
      discription: step,
      completed: false,
      Highlighted: index === 0 ? true : false,
      selected: index === 0 ? true : false
     }
  
))
      stepRef.current=SetStep;
     const current = updateStep(currStep - 1, stepRef.current)
     setNewStep(current)
 },[steps, currStep])
 const displaySteps =newStep.map((step, index)=>{
return(

   (
      <div key={index} className={index!== newStep.length -1 ? "w-50 flex items-center" : "flex items-center"}>
       <div className="relative flex flex-col justify-center items-center">
       <div className={`transition  duration-500 rounded-full border-2 bg-blue-300 border-blue-300 h-8 w-8 flex justify-center items-center${step.selected? " bg-sky-600 text-black items-center border-sky-600": ""}`}>
         {step.completed? <TiTick/> : <FaDotCircle/>}</div>
       <div className={`absolute top-0 text-center mt-10 w-32 text-xm font-medium${step.Highlighted? "text-sky-500" :""}`}>
          {step.discription}</div>
      </div>
       <div className={`flex-auto  border-t-3 z-50 border-gray-300 transition duration-500 content-none${step.completed? "border-green-400" : "border-gray-300"}`}></div>
       </div>
    )
)
 })
 

    return(
        <>
        <div className="flex  text-center  mt-3 justify-between items-center mx-4 p-4 ">
     {displaySteps}
        </div>
        </>
    )

}
export default ProgressSteps;