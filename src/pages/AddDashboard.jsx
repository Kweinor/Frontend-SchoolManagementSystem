function AddDashboard({text,head,icon}){
    return(
        <div className="flex ml-60 gap-4 ">
            <figure className="">
               {icon}
            </figure>
            <aside>
        <h3 className="text-2xl">{head}</h3>
        <p className="w-125">{text}</p>
            </aside>
        </div>
    )
}
export default AddDashboard;