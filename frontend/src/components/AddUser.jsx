import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";

function AddUser() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm();

  let [loading, setLoading] = useState(false);
  let [serverError, setServerError] = useState("");

  let navigate = useNavigate();

  //form submit
  const onUserCreate = async (newUser) => {
    setLoading(true);
    setServerError("");
    try {
      let res = await fetch("https://user-management-app-1-uyfs.onrender.com/user-api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newUser),
      });
      const data = await res.json();

      if (res.ok) {
        navigate("/users-list");
      } else if (res.status === 409 || data.message.includes("exists")) {
        setError("email", { 
          type: "manual", 
          message: "This email is already registered" 
        });
      } else {
        setServerError(data.message || "An error occurred");
      }
    } catch (err) {
      setServerError("Connection failed. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }; 

  return (
    <div className="text-center">
      <h1 className="text-5xl text-gray-600">Add New User</h1>

      {serverError && (
        <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 flex items-center gap-2">
          <span>⚠️</span>
          <p className="font-medium text-sm">{serverError}</p>
        </div>
      )}

      {/* Create user form */}
      <form onSubmit={handleSubmit(onUserCreate)} className="max-w-96 mx-auto mt-10">

        <input type="text" {...register("name", { required: "Name is required" })} className="mb-5 border w-full text-2xl" placeholder="Name" />
        {errors.name && <span className="text-red-500 text-xs mt-1 italic">{errors.name.message}</span>}

        <input type="email" {...register("email",{required:"email is required"})} className="mb-5 border w-full text-2xl" placeholder="Email" />
        {errors.email && (
          <div className="flex items-center gap-1 mt-1">
            <span className="text-red-500 text-xs italic font-medium">{errors.email.message}</span>
          </div>
        )}

        <input
          type="date"
          {...register("dateOfBirth",{required:"dob is required"})}
          className="mb-5 border w-full text-2xl"
          placeholder="Date of birth"
        />
        {errors.dateOfBirth && <span className="text-red-500 text-xs mt-1 italic">{errors.dateOfBirth.message}</span>}

        <input
          type="number"
          {...register("mobileNumber", { required: "mobile no is required" })}
          className="mb-5 border w-full text-2xl"
          placeholder="Mobile number"
        />
        {errors.mobileNumber && <span className="text-red-500 text-xs mt-1 italic">{errors.mobileNumber.message}</span>}

        {/* ✅ UPDATED BUTTON */}
        <button
          type="submit"
          disabled={loading}
          className={`text-2xl px-8 py-4 rounded-2xl text-lime-50 ${
            loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-500"
          }`}
        >
          {loading ? "Adding..." : "Add User"}
        </button>

        {/* ✅ OPTIONAL LOADING TEXT */}
        {loading && (
          <p className="mt-3 text-blue-600 animate-pulse">
            Please wait, adding user...
          </p>
        )}

      </form>
    </div>
  );
}

export default AddUser;