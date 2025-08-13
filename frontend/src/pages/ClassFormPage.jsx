import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import {
  createClass,
  getSingleClass,
  updateClass,
} from "../services/classService";
import { useMutation, useQuery } from "@tanstack/react-query";
import Loader from "../components/Loader";

const ClassFormPage = () => {
  // get class id from params
  const { id } = useParams();

  // state for store form data
  const [formData, setFormData] = useState({
    title: "",
    code: "",
    description: "",
  });

  const navigate = useNavigate();

  // handle form data
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // fetch class data
  const {
    data: classObj,
    isLoading: classLoading,
    isError: classError,
  } = useQuery({
    queryKey: ["class", id],
    queryFn: () => getSingleClass(id),
    enabled: !!id,
  });

  // set form data in first load
  useEffect(() => {
    if (!classObj) return;
    setFormData(classObj);
  }, [classObj]);

  // mutaion for class updation and addision
  const classMutaion = useMutation({
    mutationFn: (data) => {
      return id ? updateClass(data, id) : createClass(data);
    },
    onSuccess: () => {
      toast.success("Class Added successfully");
      navigate("/classes");
    },
    onError: (err) => {
      toast.error(err.response?.data?.message);
    },
  });

  // handle form submision
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.code.trim() ||
      !formData.description.trim()
    ) {
      return toast("All fields are required");
    }

    classMutaion.mutate(formData);
  };

  useEffect(() => {
    if (classError) {
      const err = classError;
      toast.error(err.resonse?.data?.message);
    }
  }, [classError]);

  if (classLoading) {
    return <Loader />;
  }

  return (
    <div className="flex flex-col justify-center p-8 pt-12 border border-blue-50  mx-auto items-center w-96 bg-white rounded-xl shado">
      <form
        onSubmit={handleSubmit}
        className="w-full   text-zinc-700 flex flex-col gap-8"
      >
        {/* class title */}
        <div className="flex flex-col gap-1">
          <input
            className="py-2 px-4 border outline-0 border-zinc-200 rounded"
            type="text"
            name="title"
            placeholder="Title"
            value={formData?.title || ""}
            onChange={handleChange}
          />
        </div>
        {/* class code */}
        <div className="flex flex-col gap-1">
          <input
            className="py-2 px-4 border outline-0 border-zinc-200 rounded"
            type="text"
            name="code"
            placeholder="Code"
            value={formData?.code || ""}
            onChange={handleChange}
          />
        </div>

        {/* class description */}
        <div className="flex flex-col gap-1">
          <input
            className="py-2 px-4 border outline-0 border-zinc-200 rounded"
            type="text"
            name="description"
            placeholder="Description"
            value={formData?.description || ""}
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

export default ClassFormPage;
