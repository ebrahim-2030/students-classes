import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  createStudent,
  getSingleStudent,
  updateStudent,
} from "../services/StudentService";
import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import Loader from "../components/Loader";

const StudentFormPage = () => {
  // get studen id from params
  const { id } = useParams();

  // state to store form data
  const [formData, setFormData] = useState({
    studentName: "",
    lastname: "",
    email: "",
  });

  const navigate = useNavigate();

  // handle form data
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // fetch student data
  const {
    data: student,
    isLoading: studentLoading,
    isError: studentError,
  } = useQuery({
    queryKey: ["student", id],
    queryFn: () => getSingleStudent(id),
    enabled: !!id,
  });

  // fetch student data on first load
  useEffect(() => {
    if (!student) return;

    setFormData(student);
  }, [student]);

  // mutaion for update and add student
  const studentMutation = useMutation({
    mutationFn: (data) => {
      return id ? updateStudent(id, data) : createStudent(data);
    },

    onSuccess: () => {
      toast.success(`Student ${id ? "updated" : "added"} successfully`);
      navigate("/students");
    },
    onError: (err) => {
      toast.error(err.response?.data?.message);
    },
  });

  // handle form submision
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.studentName.trim() ||
      !formData.lastname.trim() ||
      !formData.email.trim()
    ) {
      return toast.error("All fields are required");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      return toast.error("Invalid email format");
    }
    studentMutation.mutate(formData);
  };

  // handle error
  useEffect(() => {
    if (studentError) {
      const err = studentError;
      toast.error(err.resonse?.data?.message);
    }
  }, [studentError]);

  // handle loading
  if (studentLoading) {
    return <Loader />;
  }

  return (
    <div className="flex flex-col justify-center p-8 pt-12 border border-blue-50  mx-auto items-center w-96 bg-white rounded-xl shado">
      <form
        onSubmit={handleSubmit}
        className="w-full   text-zinc-700 flex flex-col gap-8"
      >
        {/* student name */}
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

        {/* student lastname  */}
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

        {/* student email */}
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

        {/* submision button */}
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
