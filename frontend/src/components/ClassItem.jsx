import React from "react";
import { useNavigate } from "react-router-dom";
import { deleteClass } from "../services/classService";
import toast from "react-hot-toast";

const ClassItem = ({ cls, index, fetchAllClasses }) => {
  const navigate = useNavigate();

  const handleDeleteClass = async () => {
    const confirm = window.confirm(
      "Are you sure , you wanna delete this class?"
    );
    if (!confirm) {
      return;
    }
    try {
      const res = await deleteClass(cls._id);

      if (res) {
        toast.success("Class deleted successfully");
        fetchAllClasses();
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
    <tr className="border-y border-zinc-300 ">
      <td className="px-2 py-4 font-bold">{cls.code}</td>
      <td className="px-2 py-4 capitalize">{cls.title}</td>
      <td className="px-2 py-4 max-sm:hidden capitalize">{cls.description}</td>
      {/* <td className="px-2 py-4 max-sm:hidden">{cls.email}</td> */}
      <td className="flex text-xs gap-3 px-2 py-4 flex-col items-center lg:flex-row  ">
        <button
          onClick={() => navigate(`/classes/edit/${cls._id}`)}
          className="border w-24 py-0.5 mt-1 rounded cursor-pointer border-blue-400 text-blue-400 bg-blue-50"
        >
          {" "}
          edit
        </button>
        <button
          onClick={handleDeleteClass}
          className="border w-24 py-0.5 mt-1 rounded cursor-pointer border-red-500 text-red-500 bg-red-50"
        >
          delete
        </button>
      </td>
      <td className="px-2 py-4  max-sm:hidden">
        <button
          onClick={() => navigate(`students/${cls._id}`)}
          className=" underline cursor-pointer"
        >
          view students
        </button>
      </td>
    </tr>
  );
};

export default ClassItem;
