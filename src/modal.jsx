function Modal( {children, open, onClose}){
    return(
        <div onClick={onClose} className={`justify-center flex z-50 rounded-4xl fixed inset-0 transition-colors ${open? "visible bg-black/20" : "invisible"}`}>
            {children}
        </div>
    )
}
export default Modal;