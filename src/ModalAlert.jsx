import InputForLogin from "./InputForLogin";
function ModalAlert(){
    return(
        <div className="flex flex-col">
                  <span className="text-lg text-gray-500"> It is our great pleasure to have you on board! </span>
        <InputForLogin placeholder={"Enter the name of admin" }/>
        <InputForLogin placeholder={"Enter name of school" }/>
        <InputForLogin placeholder={"Enter the school email" }/>
        </div>

    )
}
export default ModalAlert;