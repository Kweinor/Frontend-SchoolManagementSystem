function Team(){
    return(
        <div className="flex flex-col gap-10">
            <select className="h-14 border-gray-300 w-100 rounded-sm text-gray-400 border-2">
  <option  value="" disabled selected hidden>Number of staff</option>
  <option value="10">10</option>
  <option value="15">15</option>
  <option value="20">20</option>
  
</select>
<select className="mb-15 h-14 border-gray-300 w-100 rounded-sm text-gray-400 border-2">

  <option  value="" disabled selected hidden>School address</option>
  <option value="apple">Digital Address</option>
  <option value="banana">Postal Address</option>
  
</select>
        </div>
    )
}
export default Team;