import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  createStudent,
  getAllStudents,
  getSingleStudent,
  updateStudent,
} from "../services/StudentService";
import { useNavigate, useParams } from "react-router-dom";
import {
  createClass,
  getSingleClass,
  updateClass,
} from "../services/classService";

const ClassFormPage = () => {
  const { id } = useParams();

  const [formData, setFormData] = useState({
    title: "",
    code: "",
    description: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    if (id) {
      const fetchClassData = async () => {
        try {
          const res = await getSingleClass(id);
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
      fetchClassData();
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.code.trim() ||
      !formData.description.trim()
    ) {
      return toast.error("All fileds are required");
    }
    try {
      let res;

      if (id) {
        res = await updateClass(formData, id);
      } else {
        res = await createClass(formData);
      }

      if (res.success) {
        toast.success(`Class ${id ? "updated" : "created"} successfully`);
        navigate("/classes");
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
            name="title"
            placeholder="Title"
            value={formData.title || ""}
            onChange={handleChange}
          />
        </div>
        <div className="flex flex-col gap-1">
          <input
            className="py-2 px-4 border outline-0 border-zinc-200 rounded"
            type="text"
            name="code"
            placeholder="Code"
            value={formData.code || ""}
            onChange={handleChange}
          />
        </div>
        <div className="flex flex-col gap-1">
          <input
            className="py-2 px-4 border outline-0 border-zinc-200 rounded"
            type="text"
            name="description"
            placeholder="Description"
            value={formData.description || ""}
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

export default ClassFormPage;
