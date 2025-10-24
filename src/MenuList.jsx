function MenuList({text, link, icon, dropicon,handleClick, activeItem}){
    return(
        <a href={link} onClick={() => handleClick('student')} className={`flex pl-12 px-1.5 py-2.5 ${activeItem==='student'? "bg-sky-600" : "bg-transparent"} rounded-sm items-center gap-1.5 hover:bg-sky-400`}>
            {icon}
            {text}
            {dropicon}</a> 
    )
}
export default MenuList;