function AddModal( {children, add, onClick}){
    return(
        <div onClick={onClick} className={`justify-center flex z-50 fixed inset-0 transition-colors ${add? "visible bg-black/5" : "invisible"}`}>
            {children}
        </div>
    )
}
export default AddModal;