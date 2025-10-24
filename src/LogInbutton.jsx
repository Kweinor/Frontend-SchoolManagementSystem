
function LogInbutton({handleSumbit, }){
    return(
       <button onClick={()=>handleSumbit("next")} className="p-3.5 mt-5 cursor-pointer rounded-sm w-100 bg-sky-600" >Next</button>
    )
}
export default LogInbutton;