
import React, { useState } from "react";
import { useForm } from "react-hook-form";

function Settings() {
  const { register, handleSubmit, reset } = useForm();
  const [submittedData, setSubmittedData] = useState(null);

  const onSubmit = (data) => {
    console.log(data); // Check what user submitted
    setSubmittedData(data); // Save data to state
    reset(); // (optional) clear the form after submit
  };

  return (
    <div className="p-6">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <input {...register("firstName")} placeholder="First Name" className="border p-2" />
        <input {...register("lastName")} placeholder="Last Name" className="border p-2" />
        <input {...register("email")} placeholder="Email" className="border p-2" />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Submit
        </button>
      </form>

      {/* Show the submitted data */}
      {submittedData && (
        <div className="mt-6 bg-gray-100 p-4 rounded">
          <h2 className="text-lg font-bold mb-2">Submitted Information:</h2>
          <p><strong>First Name:</strong> {submittedData.firstName}</p>
          <p><strong>Last Name:</strong> {submittedData.lastName}</p>
          <p><strong>Email:</strong> {submittedData.email}</p>
        </div>
      )}
    </div>
  );
}

export default Settings;
