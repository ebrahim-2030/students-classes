import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  createStudent,
  getAllStudents,
  getSingleStudent,
  updateStudent,
} from "../services/StudentService";
import { useNavigate, useParams } from "react-router-dom";

const StudentFormPage = ({ isEditing }) => {
  const { id } = useParams();

  const [formData, setFormData] = useState({
    studentName: "",
    lastname: "",
    email: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    if (id) {
      const fetchStudentData = async () => {
        try {
          const res = await getSingleStudent(id);
          console.log(res);

          setFormData(res.data);
        } catch (err) {
          if (import.meta.env.VITE_NODE_ENV === "development") {
            toast.error(err.message);
            console.log(err);
          } else {
            toast.error("Something went wrong. Please try again.");
          }
        }
      };
      fetchStudentData();
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.studentName.trim() ||
      !formData.lastname.trim() ||
      !formData.email.trim()
    ) {
      return toast.error("All fileds are required");
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      return toast.error("Please enter a valid email address");
    }
    try {
      let res;
      if (isEditing) {
        res = await updateStudent(id, formData);
      } else {
        res = await createStudent(formData);
      }

      if (res.success) {
        toast.success(
          `Student ${isEditing ? "updated" : "created"} successfully`
        );
        navigate("/students");
        getAllStudents();
      } else {
        toast.error(res.message);
      }
    } catch (err) {
      if (import.meta.env.VITE_NODE_ENV === "development") {
        toast.error(err.message);
        console.log(err);
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <div className="flex flex-col justify-center p-8 pt-12 border border-blue-50  mx-auto items-center w-96 bg-white rounded-xl shado">
      
      <form
        onSubmit={handleSubmit}
        className="w-full   text-zinc-700 flex flex-col gap-8"
      >
        <div className="flex flex-col gap-1">
          <input
            className="py-2 px-4 border outline-0 border-zinc-200 rounded"
            type="text"
            name="studentName"
            placeholder="Name"
            value={formData.studentName || ""}
            onChange={handleChange}
          />
        </div>
        <div className="flex flex-col gap-1">
          <input
            className="py-2 px-4 border outline-0 border-zinc-200 rounded"
            type="text"
            name="lastname"
            placeholder="lastname"
            value={formData.lastname || ""}
            onChange={handleChange}
          />
        </div>
        <div className="flex flex-col gap-1">
          <input
            className="py-2 px-4 border outline-0 border-zinc-200 rounded"
            type="email"
            name="email"
            placeholder="email"
            value={formData.email || ""}
            onChange={handleChange}
          />
        </div>

        <button
          type="submit"
          className="py-1.5 px-6 bg-blue-500  mx-auto text-white mb-2 rounded-md cursor-pointer"
        >
          {id ? "Update" : "Add"}
        </button>
      </form>
    </div>
  );
};

export default StudentFormPage;
