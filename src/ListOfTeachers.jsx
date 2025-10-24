function ListOfTeacher({data}){
return(
    <div className="overflow-x-auto">
    <table className="w-200 ml-45  bg-white border border-l-0 border-r-0 border-gray-300">
      <thead>
        <tr className="">
          <th className="p-2"></th>
          <th className="p-2">Name</th>
          <th className="p-2">Subject</th>
          <th className=" p-2">Class</th>
          <th className=" p-2">Email</th>
          <th className="p-2">Gender</th>
        </tr>
      </thead>
      <tbody >
        {data.map((data, index) => (
          <tr key={index} className="text-center  odd:bg-sky-50 even:bg-gray-100">
                {data.imageUrl && (
                  <img 
                    src={data.imageUrl} 
                    alt="Uploaded" 
                    className="w-12 h-12 object-cover rounded-full mx-auto"
                  />
                )}
            <td className="p-2">{data.fullName}</td>
            <td className=" p-2">{data.subject}</td>
            <td className=" p-2">{data.class}</td>
            <td className="p-2">{data.email}</td>
            <td className="p-2">{data.gender}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

}
export default ListOfTeacher;