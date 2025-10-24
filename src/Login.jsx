
import LogInbutton from "./LogInbutton";
import Dashboard from "./pages/Dashboard";
import ModalAlert from "./ModalAlert";
import ProgressSteps from "./ProgressSteps";
import Password from "./password";
import Team from "./Team";
import { useState } from "react";
import StepperContext from './StepperContext'
import { useNavigate } from "react-router-dom";



function Login({count}){
   const steps=["Your details", "Choose a password", "invite your team"]
    //const text=["name and email", "Choose a secured password", "Start collaborating", "For account verification"]
   const headings=["Welcome, create your school account","Udemy school, Choose your password", "Udemy school, Choose your staffs"]
 
   const [currStep,setCurrStep] =useState(1)
   const [changeHead,setChageHead]=useState(0)
   const [userData, setUserData]=useState('')
   const [finalData, setFinalData]=useState([])

   const navigate = useNavigate();

 const down ="Already have an account?" 

function displaySteps(step)
{switch(step){
    case 1:
        return <ModalAlert/>
    case 2:
        return <Password/>
    case 3:
        return <Team/>
    default:
    
}}

/*const handleSumbit =(direction)=>{
    let newStep =currStep
    direction === "next"?  newStep++ : newStep--
    newStep >0 && newStep <= steps.length && setCurrStep(newStep) && <Navigate to="dashbord"/>
   setChageHead(changeHead+ 1)
   {isLogedIn? <Navigate to="dashboard"/> : <Navigate to="login"/>}
   setIsLogedIn(true)
}*/
const handleSubmit = (direction) => {
    let newStep = currStep;
  
    if (direction === "next") {
      newStep++;
    } else {
      newStep--;
    }
  
    if (newStep > steps.length) {
      // Finished all steps, navigate to Home
      navigate("/dashboard");
    } else {
      setCurrStep(newStep);
      setChageHead(changeHead + 1);
    }
  };
  
    return(
    <div className=" flex max-h-screen flex-col pb-20 bg-gray-50 items-center justify-center ">
    <h1 className="mt-10 text-4xl flex flex-col " >{headings[changeHead]} </h1>
<form className="mt-10 flex flex-col h-500 py-20 px-20 bg-white" action="#">
  
 <div>  <StepperContext.Provider value={{userData, setUserData, finalData, setFinalData}}>
        {displaySteps(currStep)}
    </StepperContext.Provider></div> 
<div className=""><LogInbutton count={count} steps={steps} currStep={currStep} handleSumbit={handleSubmit}/></div>
<p className="flex mt-6 justify-center">{currStep ===  1 ? down  : ""}{currStep===1 ?  <a className="text-blue-600" href="">sign up </a>:""}</p>
<p className="flex justify-center" >{currStep ===  2 ? "Must be at least 8 characters." :""}</p>
        </form>

    <ProgressSteps steps={steps} currStep={currStep} />
   
</div>

    )
}

export default Login;