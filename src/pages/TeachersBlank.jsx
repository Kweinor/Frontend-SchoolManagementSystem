import SupportButton from './SupportButton'
function TeachersBlank({picture}){
    return(
        <section className="ml-42 mt-10 flex justify-center items-center h-100 w-200 gap-12 bg-gray-100">
<div className="flex ml-20 justify-center items-center flex-col">
    <img src={picture} alt="" className='w-60 ml-20 mt-10 h-40'/> 
    <h4 className="flex ml-20 mt-10 text-3xl">No Student at this time</h4>
<span className="flex ml-20 ">Student will appear here after they enroll in your school.  </span>
</div>
<aside className='mt-80'>
    <SupportButton />
</aside>
        </section>
       
    )
}
export default TeachersBlank;