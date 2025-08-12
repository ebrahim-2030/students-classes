import React, { useEffect } from "react";
import { deleteStudent, getAllStudents } from "../services/StudentService";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const StudentItem = ({ stu, index, fetchStudents }) => {
  const navigate = useNavigate();
  const handleDeleteStudent = async () => {
    const confirm = window.confirm(
      "Are you sure, you wanna delete this record?"
    );

    if (!confirm) return;

    try {
      const res = await deleteStudent(stu._id);
      if (res.success) {
        toast.success("Student deleted successfully");
        fetchStudents();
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
    <tr className="border-y border-zinc-300">
      <th className="px-2 py-4">{index}</th>
      <td className="px-2 py-4 capitalize">{stu.studentName}</td>
      <td className="px-2 py-4 max-sm:hidden capitalize">{stu.lastname}</td>
      <td className="px-2 py-4 max-sm:hidden">{stu.email}</td>
      <td className="flex text-xs gap-3 px-2 py-4 flex-col items-center lg:flex-row  ">
        <button
          onClick={() => navigate(`/students/edit/${stu._id}`)}
          className="border w-24 py-0.5 mt-1 rounded cursor-pointer border-blue-400 text-blue-400 bg-blue-50"
        >
          {" "}
          edit
        </button>
        <button
          onClick={handleDeleteStudent}
          className="border w-24 py-0.5 mt-1 rounded cursor-pointer border-red-500 text-red-500 bg-red-50"
        >
          delete
        </button>
      </td>
      <td className="px-2 py-4  max-sm:hidden">
        <button
          onClick={() => navigate(`details/${stu._id}`)}
          className=" underline cursor-pointer"
        >
          view profile
        </button>
      </td>
    </tr>
  );
};

export default StudentItem;
